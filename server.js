require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 1000 * 60 * 60 * 24 } // 1 jour
}));

app.use(express.static(path.join(__dirname, 'public')));


app.get('/auth/discord', (req, res) => {
    const clientId = process.env.DISCORD_CLIENT_ID;
    const redirectUri = encodeURIComponent(process.env.DISCORD_REDIRECT_URI);
    const url = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=identify`;
    res.redirect(url);
});

// 2. Discord nous renvoie l'utilisateur avec un code d'autorisation
app.get('/auth/discord/callback', async (req, res) => {
    const code = req.query.code;
    if (!code) return res.redirect('/?error=no_code');

    try {
        // ÉTAPE 1 : Échanger le code contre un Token d'accès global
        const tokenResponse = await fetch('https://discord.com/api/oauth2/token', {
            method: 'POST',
            body: new URLSearchParams({
                client_id: process.env.DISCORD_CLIENT_ID,
                client_secret: process.env.DISCORD_CLIENT_SECRET,
                code: code,
                grant_type: 'authorization_code',
                redirect_uri: process.env.DISCORD_REDIRECT_URI,
            }),
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });

        const tokenData = await tokenResponse.json();
        if (tokenData.error) throw new Error(tokenData.error_description);

        // ÉTAPE 2 : Récupérer le profil global (pour avoir son ID Discord)
        const userResponse = await fetch('https://discord.com/api/users/@me', {
            headers: { authorization: `Bearer ${tokenData.access_token}` }
        });
        const userData = await userResponse.json();

        // ÉTAPE 3 : Vérifier sa présence sur le serveur avec le Bot
        const guildId = process.env.DISCORD_GUILD_ID;
        const botToken = process.env.DISCORD_BOT_TOKEN;
        
        // On crée un tableau avec toutes tes variables de rôles
        const allowedRoles = [
            process.env.ROLE_CHIEF,
            process.env.ROLE_INSTRUCTOR,
            process.env.ROLE_RECRUITER,
            process.env.ROLE_APPRENTI,
            process.env.ROLE_ACADEMY
        ].filter(Boolean); // Retire les valeurs vides ou indéfinies au cas où

        const memberResponse = await fetch(`https://discord.com/api/guilds/${guildId}/members/${userData.id}`, {
            headers: { 
                'Authorization': `Bot ${botToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (!memberResponse.ok) {
            console.log(`[AUTH] Refusé : ${userData.username} n'est pas sur le serveur.`);
            return res.redirect('/?error=not_in_server');
        }

        const memberData = await memberResponse.json();

        // ÉTAPE 4 : Vérifier s'il possède AU MOINS UN des rôles autorisés
        const hasAccess = memberData.roles.some(role => allowedRoles.includes(role));

        if (!hasAccess) {
            console.log(`[AUTH] Refusé : ${userData.username} n'a pas les grades requis.`);
            return res.redirect('/?error=access_denied');
        }

        // ÉTAPE 5 : Tout est valide, on sauvegarde la session
        req.session.user = {
            id: userData.id,
            username: userData.username,
            avatar: userData.avatar 
                ? `https://cdn.discordapp.com/avatars/${userData.id}/${userData.avatar}.png`
                : 'https://cdn.discordapp.com/embed/avatars/0.png'
        };

        console.log(`[AUTH] Connexion réussie pour ${userData.username}`);
        
        // Rediriger vers l'application
        res.redirect('/');
        
    } catch (error) {
        console.error('[AUTH] Erreur OAuth:', error);
        res.redirect('/?error=oauth_failed');
    }
});
// 3. Route pour vérifier si le joueur est connecté depuis le frontend (app.js)
app.get('/api/user', (req, res) => {
    if (req.session.user) {
        res.json({ authenticated: true, user: req.session.user });
    } else {
        res.status(401).json({ authenticated: false });
    }
});

// 4. Déconnexion
app.get('/auth/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`[SASP] Serveur démarré sur http://localhost:${PORT}`);
});