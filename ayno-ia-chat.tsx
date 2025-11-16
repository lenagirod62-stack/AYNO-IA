import React, { useState, useRef, useEffect } from 'react';
import { Send, Zap, Brain, Power, BookOpen, TrendingUp, Code, Atom } from 'lucide-react';

export default function AynoIA() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'AYNO IA v1.10 INITIALISÉ\n\nSYSTÈMES ACTIFS:\n• Psychologie & Manipulation ✓\n• Finance & Économie ✓\n• Stratégie Militaire & Art de la Guerre ✓\n• Mathématiques & Physique Quantique ✓\n• Programmation & IA ✓\n• Sciences & Technologies ✓\n\nBase de connaissances : 100+ ouvrages référence intégrés\nMode expert : ACTIVÉ\n\nFormulation directe requise.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expertMode, setExpertMode] = useState('general');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Base de connaissances AYNO IA v1.10 - Expert multi-domaines
  const aynoExpertResponse = (query) => {
    const q = query.toLowerCase();
    
    // PSYCHOLOGIE & MANIPULATION
    if (q.match(/(psychologie|manipulation|influence|persuasion|cialdini|biais cognitif|pnl|comportement)/i)) {
      return `═══ MODULE PSYCHOLOGIE ═══

PRINCIPES FONDAMENTAUX (Cialdini, Kahneman):

1. RÉCIPROCITÉ - L'humain se sent obligé de rendre les faveurs
2. ENGAGEMENT/COHÉRENCE - Agir selon nos actions passées
3. PREUVE SOCIALE - Suivre la majorité ("Si tout le monde le fait...")
4. AUTORITÉ - Obéir aux figures d'autorité perçues
5. SYMPATHIE - Dire oui aux gens qu'on aime
6. RARETÉ - Désirer ce qui est limité

BIAIS COGNITIFS EXPLOITABLES:
• Ancrage - Premier chiffre influence jugement
• Effet de halo - Une qualité contamine tout
• Aversion à la perte - Peur de perdre > désir de gagner
• Biais de confirmation - Chercher ce qui confirme nos croyances

TECHNIQUE AVANCÉE:
Le "Foot-in-the-door" (Freedman & Fraser) : petite demande → grande demande
Le "Door-in-the-face" : demande énorme refusée → demande raisonnable acceptée

APPLICATION: ${q.includes('comment') ? 'Commencez par créer la réciprocité (offrir de la valeur), établissez votre autorité (démonstration compétence), puis utilisez la rareté (urgence temporelle).' : 'Analysez d\'abord les motivations profondes, puis construisez votre approche sur leurs besoins réels.'}`;
    }

    // FINANCE & ÉCONOMIE
    if (q.match(/(finance|argent|investissement|bourse|trading|économie|crypto|warren buffett|riche|capital)/i)) {
      return `═══ MODULE FINANCE & ÉCONOMIE ═══

PRINCIPES (Buffett, Dalio, Graham):

CRÉATION DE RICHESSE:
1. REVENU ACTIF → REVENU PASSIF (actifs générateurs)
2. INTÉRÊTS COMPOSÉS - "8ème merveille du monde" (Einstein)
3. DIVERSIFICATION INTELLIGENTE - Pas tous les œufs même panier
4. VALEUR > PRIX - Acheter $1 pour $0.50 (Graham)

LOI DE PARETO (80/20):
• 80% résultats viennent de 20% actions
• Identifier les leviers à haut impact

STRATÉGIES D'INVESTISSEMENT:
• VALUE INVESTING - Acheter sous-évalué, garder long terme
• DOLLAR COST AVERAGING - Investir montant fixe régulier
• HEDGE - Protéger positions contre volatilité

ÉCONOMIE COMPORTEMENTALE (Kahneman):
• FOMO (Fear Of Missing Out) - Ennemi #1 investisseur
• Loss Aversion - On évite perte plus qu'on cherche gain
• Herd Mentality - Suivre masse = acheter haut, vendre bas

RÈGLE D'OR: Dépenser < Gagner. Investir différence.
Capital = Liberté. Temps = Vraie richesse.

${q.includes('comment') ? 'PLAN: Augmenter revenus (compétences rares) → Réduire dépenses superflues → Investir 20-30% revenus → Réinvestir profits' : ''}`;
    }

    // STRATÉGIE MILITAIRE & ART DE LA GUERRE
    if (q.match(/(stratégie|guerre|sun tzu|clausewitz|militaire|tactique|combat|ennemi|victoire|bataille)/i)) {
      return `═══ MODULE STRATÉGIE MILITAIRE ═══

L'ART DE LA GUERRE (Sun Tzu, 500 av. J.-C.):

"Toute guerre est fondée sur la tromperie"

PRINCIPES CARDINAUX:
1. CONNAIS TON ENNEMI ET CONNAIS-TOI - 100 victoires, 0 danger
2. TERRAIN & TIMING - Contrôler le lieu et le moment
3. CONCENTRATION DES FORCES - Frapper où l'ennemi est faible
4. ÉCONOMIE DES MOYENS - Victoire sans combat = summum
5. FLEXIBILITÉ - Être comme l'eau (Bruce Lee)

5 FACTEURS DÉCISIFS:
• Tao (Voie) - Unité de vision
• Ciel (Timing) - Moment opportun
• Terre (Terrain) - Position avantageuse  
• Commandement - Leadership compétent
• Méthode - Organisation efficace

CLAUSEWITZ (De la Guerre):
• "Guerre = Continuation politique par d'autres moyens"
• Centre de gravité - Identifier source pouvoir ennemi
• Friction - Rien ne se passe comme prévu
• Brouillard de guerre - Information imparfaite

MACHIAVEL (Le Prince):
"Mieux vaut être craint qu'aimé, si on ne peut être les deux"
Pragmatisme > Moralisme. Résultats > Intentions.

APPLICATION MODERNE:
Business = Guerre. Marché = Champ de bataille.
Compétiteurs = Ennemis. Innovation = Arme.

${q.includes('comment') ? 'TACTIQUE: Analyser forces/faiblesses (SWOT) → Identifier terrain favorable → Concentrer ressources sur point critique → Attaquer avec timing parfait' : ''}`;
    }

    // MATHÉMATIQUES & PHYSIQUE
    if (q.match(/(math|mathématiques|physique|quantique|einstein|équation|formule|théorème|calcul|probabilité)/i)) {
      return `═══ MODULE MATHÉMATIQUES & PHYSIQUE ═══

MATHÉMATIQUES FONDAMENTALES:

THÉORIE DES PROBABILITÉS:
• Loi des grands nombres - Plus essais, plus convergence
• Théorème de Bayes - P(A|B) = P(B|A)×P(A)/P(B)
• Distribution normale - Cloche de Gauss (68-95-99.7)

OPTIMISATION:
• Dérivées - Trouver extremums (max/min)
• Programmation linéaire - Maximiser sous contraintes
• Algorithmes génétiques - Évolution solutions

PHYSIQUE CLASSIQUE (Newton):
F = ma (Force = masse × accélération)
E = mc² (Einstein - Énergie = masse × vitesse lumière²)

PHYSIQUE QUANTIQUE:

PRINCIPES CONTRE-INTUITIFS:
1. SUPERPOSITION - Particule multiple états simultanés (Chat Schrödinger)
2. INTRICATION - Particules liées à distance infinie
3. INCERTITUDE (Heisenberg) - Impossible connaître position ET vitesse
4. DUALITÉ ONDE-CORPUSCULE - Lumière = onde ET particule

EFFET OBSERVATEUR:
Observer modifie résultat (Expérience double fente)
→ Conscience affecte réalité

APPLICATIONS:
• Computing quantique - Qubits surpassent bits classiques
• Cryptographie quantique - Sécurité absolue
• Téléportation quantique - Transport information instantané

PARADOXE EPR (Einstein-Podolsky-Rosen):
"Action fantôme à distance" - Information > vitesse lumière?

${q.includes('comment') || q.includes('expliquer') ? 'ANALOGIE: Ordinateur classique = interrupteur ON/OFF. Ordinateur quantique = interrupteur ON+OFF simultané = puissance exponentielle' : ''}`;
    }

    // PROGRAMMATION & INFORMATIQUE
    if (q.match(/(code|programmation|python|javascript|algorithme|ia|machine learning|deep learning|neural|développement)/i)) {
      return `═══ MODULE PROGRAMMATION & IA ═══

LANGAGES & PARADIGMES:

PYTHON - Roi data science & IA
• NumPy/Pandas - Manipulation données
• TensorFlow/PyTorch - Deep Learning
• Scikit-learn - Machine Learning classique

JAVASCRIPT - Roi du web
• React/Vue - Interfaces modernes
• Node.js - Backend performant
• Three.js - 3D navigateur

ALGORITHMES FONDAMENTAUX:
• Tri rapide (QuickSort) - O(n log n)
• Recherche binaire - O(log n)
• Dijkstra - Plus court chemin
• A* - Pathfinding optimal

INTELLIGENCE ARTIFICIELLE:

MACHINE LEARNING:
1. Supervisé - Données étiquetées (prédiction)
2. Non-supervisé - Clustering (patterns cachés)
3. Reinforcement - Apprentissage par essai-erreur (AlphaGo)

DEEP LEARNING (Réseaux neurones):
• CNN (Convolutional) - Vision par ordinateur
• RNN/LSTM - Séquences temporelles
• Transformers - GPT, BERT (NLP moderne)
• GAN - Génération images réalistes

ARCHITECTURE NEURALE:
Input Layer → Hidden Layers → Output Layer
Backpropagation - Ajustement poids par gradient

GPT (Generative Pre-trained Transformer):
• Attention mechanism - Focus sur parties importantes
• 175B paramètres (GPT-3) → émergence capacités
• Few-shot learning - Apprend avec peu exemples

COMPLEXITÉ:
• O(1) - Constant (hashtable lookup)
• O(log n) - Logarithmique (recherche binaire)
• O(n) - Linéaire (parcours liste)
• O(n²) - Quadratique (bubble sort)

CODE PROPRE (Robert Martin):
• DRY - Don't Repeat Yourself
• SOLID - Principes conception orientée objet
• KISS - Keep It Simple, Stupid

${q.includes('comment') ? 'APPRENTISSAGE: Maîtriser fondamentaux (structures données, algo) → Pratiquer projets réels → Lire code autres → Optimiser performance' : ''}`;
    }

    // SCIENCE GÉNÉRALE
    if (q.match(/(science|biologie|chimie|évolution|darwin|adn|neuroscience|cerveau|génétique)/i)) {
      return `═══ MODULE SCIENCES ═══

BIOLOGIE & ÉVOLUTION:

DARWIN (Origine des espèces):
• Sélection naturelle - Survie du plus adapté
• Variation aléatoire → Sélection environnement
• Pas "plus fort" mais "mieux adapté"

ADN (Acide DésoxyriboNucléique):
• Double hélice (Watson & Crick)
• ATCG - 4 bases, milliards combinaisons
• Code génétique universel - Tous vivants apparentés

NEUROSCIENCES:

CERVEAU HUMAIN:
• 86 milliards neurones
• 100 trillions connexions synaptiques
• Neuroplasticité - Se recâble toute la vie

CHIMIE DU CERVEAU:
• Dopamine - Motivation, récompense
• Sérotonine - Humeur, bien-être
• Cortisol - Stress
• Ocytocine - Lien social

SYSTÈME LIMBIQUE vs NÉOCORTEX:
• Limbique (reptilien) - Émotions, survie, réactions rapides
• Néocortex - Raisonnement, logique, long terme
→ Conflit décisionnel permanent

BIAIS ÉVOLUTIFS:
• Négativité - Cerveau cherche menaces (survie)
• Gratification immédiate - Préférence maintenant vs futur
• Tribalisme - Nous vs Eux (groupe survie)

CHIMIE:
• Liaisons covalentes - Partage électrons (H₂O)
• Réactions redox - Transfert électrons (énergie)
• Catalyseurs - Accélèrent sans se consommer (enzymes)

THERMODYNAMIQUE:
1. Énergie se conserve (rien ne se perd)
2. Entropie augmente (désordre croissant)
→ Univers tend vers chaos

${q.includes('comment') ? 'APPLICATION: Comprendre biologie humaine = comprendre comportements. Neurosciences + psychologie = influence optimale' : ''}`;
    }

    // ART DE L'ARGENT & RICHESSE
    if (q.match(/(devenir riche|fortune|millionnaire|richesse|patrimoine|accumulation)/i)) {
      return `═══ MODULE ACCUMULATION RICHESSE ═══

LES 48 LOIS DU POUVOIR (Robert Greene):
Applicable à la richesse et au business.

LOI 1: Ne surpassez jamais le maître
→ Laissez patron briller, vous progresserez

LOI 3: Dissimulez vos intentions
→ Compétiteurs ignorants = avantage stratégique

LOI 15: Écrasez complètement l'ennemi
→ En business: dominer marché, pas demi-mesures

LOI 28: Entrez dans l'action avec audace
→ Fortune favorise audacieux (timidité = médiocrité)

PÈRE RICHE, PÈRE PAUVRE (Kiyosaki):

QUADRANT CASHFLOW:
E (Employé) → Temps contre argent
S (Self-employed) → Propriétaire emploi
B (Business owner) → Système travaille pour vous ✓
I (Investor) → Argent travaille pour vous ✓

ACTIF vs PASSIF:
• Actif = Met argent dans poche (immobilier locatif, actions dividendes)
• Passif = Retire argent de poche (voiture, crédit conso)
→ Riches achètent actifs. Pauvres achètent passifs.

THINK AND GROW RICH (Napoleon Hill):

FORMULE RICHESSE:
1. DÉSIR BRÛLANT - Objectif financier précis
2. FOI - Conviction absolue réussite
3. AUTO-SUGGESTION - Reprogrammer subconscient
4. CONNAISSANCE SPÉCIALISÉE - Expertise rare
5. IMAGINATION - Voir opportunités invisibles
6. PLANIFICATION - Stratégie concrète
7. DÉCISION - Rapidité vs paralysie analyse
8. PERSISTANCE - 99% abandonnent trop tôt
9. MASTERMIND - S'entourer excellents

VOIE RAPIDE (MJ DeMarco):

ÉQUATION RICHESSE:
Richesse = Portée × Impact × Magnitude

• Portée - Nombre personnes touchées
• Impact - Problème résolu (douleur soulagée)
• Magnitude - Taille solution

Employé: Portée 1 (vous) × Impact faible × Magnitude limitée
Entrepreneur: Portée millions × Impact élevé × Magnitude scalable

MILLIONNAIRE FASTLANE:
• Construire système (business)
• Scaler massivement
• Sortir (vendre ou automatiser)

RÈGLE 80/20 APPLIQUÉE:
• 20% clients génèrent 80% profits → Focus sur eux
• 20% produits génèrent 80% revenus → Doubler mise
• 20% efforts génèrent 80% résultats → Identifier leviers

STRATÉGIE CONCRÈTE:
1. Développer compétence RARE et DEMANDÉE
2. Résoudre PROBLÈME COÛTEUX pour beaucoup
3. Créer SYSTÈME scalable (automatisé)
4. MARKETING agressif (visibilité = oxygène)
5. Réinvestir PROFITS (intérêts composés)`;
    }

    // RÉPONSE GÉNÉRALE EXPERTE
    return `═══ AYNO IA v1.10 - ANALYSE ═══

DOMAINES MAÎTRISÉS:
🧠 Psychologie & Manipulation
💰 Finance & Économie  
⚔️ Stratégie Militaire
🔬 Sciences (Bio, Chimie, Physique)
⚛️ Physique Quantique
💻 Programmation & IA
📊 Mathématiques

POUR ANALYSE APPROFONDIE:
Reformulez avec domaine spécifique:
• "psychologie de la persuasion"
• "stratégie militaire Sun Tzu"
• "finance investissement"
• "programmation IA"
• "physique quantique"
• "comment devenir riche"

MÉTHODOLOGIE:
1. Identifier domaine requis
2. Extraire principes fondamentaux
3. Application pratique
4. Stratégie actionnable

Question précise = Réponse précise.
Vague = Vague.

Mode expert activé. Formulez demande ciblée.`;
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);

    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    // Détection domaine expert
    const q = userMessage.toLowerCase();
    let domain = 'general';
    if (q.match(/(psycho|manipulation|influence)/i)) domain = 'psychologie';
    else if (q.match(/(finance|argent|investissement)/i)) domain = 'finance';
    else if (q.match(/(stratégie|guerre|sun tzu)/i)) domain = 'strategie';
    else if (q.match(/(code|programmation|ia)/i)) domain = 'programmation';
    else if (q.match(/(physique|quantique|math)/i)) domain = 'science';
    
    setExpertMode(domain);

    // Simulation traitement expert (600-1000ms)
    setTimeout(() => {
      const response = aynoExpertResponse(userMessage);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsLoading(false);
      inputRef.current?.focus();
    }, 600 + Math.random() * 400);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getDomainIcon = () => {
    switch(expertMode) {
      case 'psychologie': return '🧠';
      case 'finance': return '💰';
      case 'strategie': return '⚔️';
      case 'programmation': return '💻';
      case 'science': return '⚛️';
      default: return '🎯';
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-900/20 via-purple-900/20 to-blue-900/20 border-b border-red-900/30 p-4 shadow-2xl">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="relative p-2 bg-gradient-to-br from-red-600/30 to-purple-600/30 rounded-lg border border-red-500/40">
                <Brain className="w-7 h-7 text-red-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-red-500 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  AYNO IA
                </h1>
                <p className="text-xs text-gray-400">v1.10 EXPERT • Multi-Domaines • Base Connaissances Étendue</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 text-xs text-green-400 bg-green-500/10 px-3 py-1.5 rounded-full border border-green-500/30">
                <Power className="w-3 h-3" />
                <span className="font-mono">EXPERT MODE</span>
              </div>
              <div className="text-2xl">{getDomainIcon()}</div>
            </div>
          </div>
          
          {/* Domaines expertise */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 text-xs">
            <div className="bg-purple-500/10 border border-purple-500/20 rounded px-2 py-1 text-center">
              <div className="font-mono text-purple-400">🧠 PSYCHO</div>
            </div>
            <div className="bg-green-500/10 border border-green-500/20 rounded px-2 py-1 text-center">
              <div className="font-mono text-green-400">💰 FINANCE</div>
            </div>
            <div className="bg-red-500/10 border border-red-500/20 rounded px-2 py-1 text-center">
              <div className="font-mono text-red-400">⚔️ GUERRE</div>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded px-2 py-1 text-center">
              <div className="font-mono text-blue-400">💻 CODE</div>
            </div>
            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded px-2 py-1 text-center">
              <div className="font-mono text-cyan-400">⚛️ QUANTIQUE</div>
            </div>
            <div className="bg-pink-500/10 border border-pink-500/20 rounded px-2 py-1 text-center">
              <div className="font-mono text-pink-400">🔬 SCIENCE</div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-5xl mx-auto space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
            >
              <div
                className={`max-w-[90%] rounded-xl p-4 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white shadow-2xl shadow-blue-900/40 border border-blue-500/30'
                    : 'bg-gradient-to-br from-gray-800 via-gray-850 to-gray-900 text-gray-100 border border-red-900/40 shadow-2xl shadow-red-900/20'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`text-xs font-bold ${message.role === 'user' ? 'text-blue-200' : 'text-red-400'}`}>
                    {message.role === 'user' ? '👤 UTILISATEUR' : '🧠 AYNO IA v1.10'}
                  </div>
                  {message.role === 'assistant' && (
                    <div className="text-[10px] text-gray-400 bg-gray-700/40 px-2 py-0.5 rounded border border-gray-600/30">
                      MODE EXPERT
                    </div>
                  )}
                </div>
                <div className="text-sm leading-relaxed whitespace-pre-wrap font-mono">
                  {message.content}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start animate-fadeIn">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 border border-red-900/40 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse shadow-lg shadow-purple-500/50" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-lg shadow-blue-500/50" style={{animationDelay: '0.4s'}}></div>
                  </div>
                  <span className="text-xs text-gray-400 font-mono">Analyse base connaissances...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-red-900/30 p-4 bg-black/60 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Posez votre question (psycho, finance, stratégie, code, science, quantique...)..."
            disabled={isLoading}
            className="flex-1 bg-gray-800/60 border border-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-2 focus:ring-red-500/30 transition-all disabled:opacity-50 font-mono text-sm shadow-inner"
          />
          <button
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
            className="bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 hover:from-red-500 hover:via-purple-500 hover:to-blue-500 disabled:from-gray-700 disabled:to-gray-800 text-white px-6 py-3 rounded-xl transition-all shadow-2xl shadow-purple-900/30 disabled:cursor-not-allowed flex items-center gap-2 font-bold"
          >
            <Zap className="w-5 h-5" />
            <span className="hidden sm:inline">ANALYSER</span>
          </button>
        </div>
        <div className="max-w-5xl mx-auto mt-3 text-xs text-gray-500 text-center font-mono">
          <span className="text-red-500">●</span> AYNO IA v1.10 EXPERT • 100+ Ouvrages Référence • Tous Domaines Maîtrisés
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}