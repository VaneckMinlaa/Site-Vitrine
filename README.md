<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
    <title>Résidence Universitaire - Bienvenue</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, sans-serif;
            background: #f5f7fb;
            color: #1e2a3e;
            line-height: 1.5;
            padding: 2rem 1.5rem;
        }

        /* Conteneur principal */
        .container {
            max-width: 1280px;
            margin: 0 auto;
        }

        /* Header avec logo + navigation simple */
        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 3rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #e0e7ef;
        }

        .logo-area {
            display: flex;
            align-items: baseline;
            gap: 0.5rem;
            flex-wrap: wrap;
        }

        .logo {
            font-size: 1.8rem;
            font-weight: 800;
            letter-spacing: -0.5px;
            background: linear-gradient(135deg, #1e3c72, #2b4c7c);
            background-clip: text;
            -webkit-background-clip: text;
            color: transparent;
        }

        .badge {
            font-size: 0.75rem;
            background: #eef2ff;
            color: #1e3c72;
            padding: 0.2rem 0.7rem;
            border-radius: 30px;
            font-weight: 500;
        }

        .nav-links {
            display: flex;
            gap: 1rem;
        }

        .nav-link {
            text-decoration: none;
            color: #2c3e66;
            font-weight: 500;
            transition: 0.2s;
            padding: 0.4rem 0;
            border-bottom: 2px solid transparent;
        }

        .nav-link:hover {
            border-bottom-color: #2b4c7c;
            color: #0f2b47;
        }

        /* Section Hero (Bienvenue) */
        .hero {
            background: linear-gradient(105deg, #ffffff 0%, #f8fafd 100%);
            border-radius: 2rem;
            padding: 2.5rem 2rem;
            margin-bottom: 2.5rem;
            box-shadow: 0 8px 20px rgba(0,0,0,0.02), 0 2px 6px rgba(0,0,0,0.05);
            border: 1px solid #eef2f8;
        }

        .hero h1 {
            font-size: 2.2rem;
            font-weight: 700;
            margin-bottom: 1rem;
            background: linear-gradient(145deg, #1f3a5f, #113255);
            background-clip: text;
            -webkit-background-clip: text;
            color: transparent;
        }

        .hero p {
            font-size: 1.1rem;
            color: #2c3e66;
            max-width: 85%;
            margin-bottom: 2rem;
        }

        .button-group {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
        }

        .btn-primary {
            background: #1f3a5f;
            color: white;
            border: none;
            padding: 0.8rem 1.8rem;
            border-radius: 40px;
            font-weight: 600;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }

        .btn-primary:hover {
            background: #0f2c48;
            transform: translateY(-2px);
        }

        .btn-secondary {
            background: transparent;
            border: 1.5px solid #b9c8e8;
            color: #1f3a5f;
            padding: 0.8rem 1.8rem;
            border-radius: 40px;
            font-weight: 600;
            font-size: 0.95rem;
            cursor: pointer;
            transition: 0.2s;
        }

        .btn-secondary:hover {
            background: #eef3fc;
            border-color: #8ba9cc;
        }

        /* Carte principale "Votre nouvelle maison" */
        .feature-card {
            background: white;
            border-radius: 2rem;
            padding: 2rem 2rem;
            margin-bottom: 2.5rem;
            box-shadow: 0 12px 28px -8px rgba(0, 0, 0, 0.08);
            border: 1px solid #eef2f8;
            transition: all 0.2s;
        }

        .feature-card h2 {
            font-size: 1.9rem;
            font-weight: 700;
            margin-bottom: 1.2rem;
            color: #0f2b41;
        }

        .feature-text {
            font-size: 1.05rem;
            color: #2d3e5f;
            line-height: 1.6;
            margin-bottom: 2rem;
            max-width: 90%;
        }

        .card-actions {
            display: flex;
            gap: 1rem;
        }

        .btn-outline-dark {
            background: transparent;
            border: 1px solid #1f3a5f;
            color: #1f3a5f;
            padding: 0.7rem 1.8rem;
            border-radius: 40px;
            font-weight: 600;
            cursor: pointer;
            transition: 0.2s;
        }

        .btn-outline-dark:hover {
            background: #1f3a5f;
            color: white;
        }

        /* Section visite (similaire à l’image : "Visite") */
        .visit-section {
            background: #eef3fc;
            border-radius: 1.8rem;
            padding: 2rem 2rem;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 1.5rem;
            margin-bottom: 2rem;
        }

        .visit-text h3 {
            font-size: 1.6rem;
            font-weight: 700;
            color: #153e60;
            margin-bottom: 0.5rem;
        }

        .visit-text p {
            color: #2c4b74;
            max-width: 90%;
        }

        .visit-button {
            background: #153e60;
            color: white;
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 40px;
            font-weight: 600;
            cursor: pointer;
            transition: 0.2s;
        }

        .visit-button:hover {
            background: #0c2d46;
            transform: scale(1.02);
        }

        /* Légère grille pour ajouter un peu de contenu visuel type galerie (optionnel mais en cohérence) */
        .info-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 1.5rem;
            margin-top: 1.5rem;
        }

        .grid-item {
            flex: 1;
            min-width: 180px;
            background: #ffffffcc;
            backdrop-filter: blur(2px);
            padding: 1rem;
            border-radius: 1.2rem;
            border: 1px solid #dee6f0;
        }

        /* Pour rendre l'ensemble aéré et adapté */
        @media (max-width: 780px) {
            body {
                padding: 1rem;
            }
            .hero p, .feature-text {
                max-width: 100%;
            }
            .hero h1 {
                font-size: 1.8rem;
            }
            .feature-card h2 {
                font-size: 1.6rem;
            }
            .header {
                flex-direction: column;
                align-items: start;
            }
        }

        /* petite ligne d'accentuation pour rappeler l'image "téléphérique et appareil photo" */
        .ambiance-note {
            font-style: italic;
            font-size: 0.85rem;
            margin-top: 1rem;
            color: #48647f;
            border-left: 3px solid #9bb7d4;
            padding-left: 1rem;
        }

        hr {
            margin: 1rem 0;
            border: 0;
            height: 1px;
            background: linear-gradient(to right, #e0e7ef, transparent);
        }

        footer {
            margin-top: 2rem;
            text-align: center;
            font-size: 0.75rem;
            color: #5d7184;
        }
    </style>
</head>
<body>
<div class="container">
    <!-- En-tête avec logo et mention 'Fermer' comme action (référence au brief) -->
    <div class="header">
        <div class="logo-area">
            <span class="logo">#Logo</span>
            <span class="badge">Résidence Officielle</span>
        </div>
        <div class="nav-links">
            <a href="#" class="nav-link">Présenter</a>
            <a href="#" class="nav-link">Fermer</a>
        </div>
    </div>

    <!-- Section Bienvenue : titre + description + boutons Présenter / Fermer  -->
    <div class="hero">
        <h1>Bienvenue à la résidence universitaire</h1>
        <p>Un lieu de vie porté pour les étudiants, où chacun trouve sa place.<br>
        Ubicataz un environnement moderne, accueillant et explicite aux études.</p>
        <div class="button-group">
            <button class="btn-primary">Présenter</button>
            <button class="btn-secondary">Fermer</button>
        </div>
    </div>

    <!-- Votre nouvelle maison (bloc principal) -->
    <div class="feature-card">
        <h2>Votre nouvelle maison</h2>
        <div class="feature-text">
            La résidence universitaire offre bien plus qu’un simple logement. C’est un espace où l’étude côtoie le soir en communauté, où chaque journée s’anime dans un endroit où les plus frappants livres couvrent une toile de soie intérieure et éclairent au téléphérique et à l’appareil photographique.
        </div>
        <div class="card-actions">
            <button class="btn-outline-dark">Écrire</button>
            <button class="btn-outline-dark">Nous visiter</button>
        </div>
        <!-- petite note d'ambiance reprenant le texte évocateur -->
        <div class="ambiance-note">
            ✦ Téléphérique & appareil photo — inspirations quotidiennes.
        </div>
    </div>

    <!-- Bloc "Visite" explicite reprenant le dernier item de l'énoncé -->
    <div class="visit-section">
        <div class="visit-text">
            <h3>Visite</h3>
            <p>Découvrez les espaces communs, les chambres modernes et l’atmosphère unique.</p>
        </div>
        <button class="visit-button">Explorer la visite</button>
    </div>

    <!-- Éléments complémentaires mais en accord avec la maquette, image, inspiration -->
    <div class="info-grid">
        <div class="grid-item">
            <strong>📚 Bibliothèque vivante</strong>
            <p>Livres, échanges et toiles de soie.</p>
        </div>
        <div class="grid-item">
            <strong>📸 Atelier photo / téléphérique</strong>
            <p>Lumière, cadre et partage créatif.</p>
        </div>
        <div class="grid-item">
            <strong>✨ Vie communautaire</strong>
            <p>Étude et moments conviviaux.</p>
        </div>
    </div>

    <hr>
    <footer>
        Résidence universitaire — environnement dédié à la réussite et à l’inspiration.
    </footer>
</div>

<!-- petite interaction facultative (rien d'obligatoire) mais pour montrer la cohérence -->
<script>
    // petits messages dans la console pour l'interaction, mais juste pour faire joli
    const btns = document.querySelectorAll('button');
    btns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if(btn.innerText.includes('Présenter')) console.log('📢 Présentation de la résidence');
            if(btn.innerText.includes('Fermer')) console.log('🔒 Fenêtre fermée (simulation)');
            if(btn.innerText.includes('Écrire')) console.log('✍️ Rédiger un témoignage / message');
            if(btn.innerText.includes('Nous visiter') || btn.innerText.includes('Explorer')) 
                console.log('👋 Redirection vers visite virtuelle');
        });
    });
</script>
</body>
</html>

#0f3bff