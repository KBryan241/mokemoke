import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  const [selectedMonths, setSelectedMonths] = useState(6)

  const monthOptions = [3, 6, 12, 24]

  return (
    <div className="bg-white">

      <nav className="fixed w-full z-50 glass border-b border-gray-100 px-4 md:px-12 py-4 flex justify-between items-center">
        <div className="font-arista text-3xl text-primary lowercase tracking-tighter">mokémoké</div>
        <div className="hidden lg:flex space-x-8 font-bold text-xs uppercase tracking-widest text-gray-500">
          <a href="#simulateur" className="hover:text-primary transition">Simulateur</a>
          <a href="#valeur" className="hover:text-primary transition">Solutions</a>
          <a href="#parcours" className="hover:text-primary transition">Parcours</a>
          <a href="#plugin" className="hover:text-primary transition">Plugin Dev</a>
          <a href="#faq" className="hover:text-primary transition">FAQ</a>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-login">
            <i className="fa-regular fa-circle-user"></i>
            <span className="hidden sm:inline">Connexion</span>
          </Link>
          <a href="#contact" className="bg-primary text-white px-6 py-2 rounded-full text-xs font-black uppercase shadow-lg hover:scale-105 transition duration-300">
            <span className="hidden md:inline">Devenir </span>Partenaire
          </a>
        </div>
      </nav>

      <section id="simulateur" className="pt-32 pb-24 px-6 bg-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="text-white fade-in">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Boostez votre pouvoir d'achat <span className="text-blue-200">instantanément.</span>
            </h1>
            <p className="text-lg text-blue-50 opacity-90 mb-8 max-w-md">
              Une solution de paiement fractionné sécurisée, portée par les institutions financières locales pour vos achats en ligne et en magasin.
            </p>
            <div className="flex items-center space-x-4 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm inline-flex">
              <i className="fa-solid fa-qrcode text-4xl text-blue-200"></i>
              <p className="text-sm font-medium">Scannez, complétez votre KYC, et obtenez votre financement.</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-2xl fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-xl font-bold mb-8 text-primary uppercase tracking-wider flex items-center">
              <i className="fa-solid fa-calculator mr-3"></i> Simulateur de Crédit
            </h3>

            <div className="mb-10">
              <div className="flex justify-between mb-4">
                <label className="text-xs font-black text-gray-400 uppercase">Montant du crédit ($)</label>
                <span id="amountDisplay" className="text-2xl font-black text-primary">2 500 $</span>
              </div>
              <input type="range" id="amountRange" min="100" max="10000" step="100" defaultValue="2500" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
            </div>

            <div className="mb-10">
              <label className="block text-xs font-black text-gray-400 uppercase mb-4">Durée du remboursement (Mois)</label>
              <div className="grid grid-cols-4 gap-2">
                {monthOptions.map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMonths(m)}
                    className={`dur-btn border-2 py-3 rounded-xl font-bold transition ${
                      selectedMonths === m
                        ? 'border-primary bg-primary text-white'
                        : 'border-gray-100 hover:border-primary'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Mensualité</span>
                <span className="font-bold text-primary" id="monthlyResult">0.00 $</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Frais de dossier (5%)</span>
                <span className="font-bold" id="feesResult">0.00 $</span>
              </div>
              <div className="pt-3 border-t border-gray-200 flex justify-between items-end">
                <span className="text-xs font-bold uppercase text-gray-400">Total dû (TAEG 13%)</span>
                <span className="text-2xl font-black text-primary" id="totalResult">0.00 $</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="valeur" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-primary">Pourquoi choisir mokémoké ?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-8 rounded-3xl border border-gray-100 bg-gray-50 hover:shadow-xl transition duration-300">
              <i className="fa-solid fa-shop text-4xl text-primary mb-6"></i>
              <h4 className="text-xl font-bold mb-4">Pour les Boutiques</h4>
              <ul className="text-sm text-gray-500 space-y-2">
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Augmentation du panier moyen</li>
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Paiement garanti à 100%</li>
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Réduction des abandons</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl border border-gray-100 bg-gray-50 hover:shadow-xl transition duration-300">
              <i className="fa-solid fa-briefcase text-4xl text-primary mb-6"></i>
              <h4 className="text-xl font-bold mb-4">Pour les Entreprises</h4>
              <ul className="text-sm text-gray-500 space-y-2">
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Digitalisation des ventes B2C</li>
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Dashboard de suivi des dossiers</li>
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Acquisition client simplifiée</li>
              </ul>
            </div>
            <div className="p-8 rounded-3xl border border-gray-100 bg-gray-50 hover:shadow-xl transition duration-300">
              <i className="fa-solid fa-user-tag text-4xl text-primary mb-6"></i>
              <h4 className="text-xl font-bold mb-4">Pour les Clients</h4>
              <ul className="text-sm text-gray-500 space-y-2">
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Financement en moins de 24h</li>
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Gestion 100% sur mobile</li>
                <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Transparence totale des coûts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="parcours" className="py-24 bg-gray-50 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-16 uppercase text-primary">Parcours 100% Digital</h2>
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <i className="fa-solid fa-qrcode text-2xl"></i>
              </div>
              <h5 className="font-bold mb-2">Scan QR</h5>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">En magasin</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <i className="fa-solid fa-id-card text-2xl"></i>
              </div>
              <h5 className="font-bold mb-2">KYC Rapide</h5>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Identité & Devis</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <i className="fa-solid fa-file-signature text-2xl"></i>
              </div>
              <h5 className="font-bold mb-2">Mandat</h5>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Signature Digitale</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <i className="fa-solid fa-basket-shopping text-2xl"></i>
              </div>
              <h5 className="font-bold mb-2">Validation</h5>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Banque & Livraison</p>
            </div>
          </div>
        </div>
      </section>

      <section id="plugin" className="py-24 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="bg-gray-900 rounded-3xl p-8 shadow-2xl font-mono text-sm text-blue-300 relative">
            <div className="flex space-x-2 mb-6">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <p className="text-gray-500 mb-2">// Intégration WooCommerce</p>
            <p><span className="text-pink-400">"mokemoke_checkout"</span>: {'{'}</p>
            <p className="pl-4">"api_key": <span className="text-green-400">"MK_LIVE_5592..."</span>,</p>
            <p className="pl-4">"order_total": <span className="text-white">2500.00</span>,</p>
            <p className="pl-4">"currency": <span className="text-green-400">"USD"</span>,</p>
            <p className="pl-4">"callback": <span className="text-green-400">"https://shop.com/success"</span></p>
            <p>{'}'}</p>
            <div className="mt-8 pt-6 border-t border-gray-800 flex justify-between items-center">
              <span className="text-xs text-gray-500 uppercase tracking-widest">v2.4 stable</span>
              <span className="bg-blue-900 text-blue-200 px-3 py-1 rounded text-[10px] uppercase font-bold">Docs API</span>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter">Plugin E-commerce <span className="text-primary lowercase font-arista">mokémoké</span></h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Intégrez notre moteur de financement à votre boutique **WooCommerce, Shopify ou site sur-mesure**. Nos connecteurs PHP/JSON permettent un déploiement en moins d'une heure.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="flex items-center bg-gray-100 px-4 py-2 rounded-lg text-xs font-bold"><i className="fa-brands fa-wordpress mr-2"></i> Wordpress</span>
              <span className="flex items-center bg-gray-100 px-4 py-2 rounded-lg text-xs font-bold"><i className="fa-brands fa-php mr-2"></i> PHP SDK</span>
              <span className="flex items-center bg-gray-100 px-4 py-2 rounded-lg text-xs font-bold"><i className="fa-brands fa-js mr-2"></i> Node.js</span>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 bg-gray-50 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-16 uppercase text-primary tracking-tighter">Foire aux questions</h2>
          <div className="space-y-4">
            <details className="bg-white p-6 rounded-2xl shadow-sm cursor-pointer group">
              <summary className="font-bold flex justify-between items-center list-none">
                Est-ce que le marchand assume le risque d'impayé ?
                <i className="fa-solid fa-chevron-down group-open:rotate-180 transition"></i>
              </summary>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                Non. Une fois le crédit validé par la banque/EMF, mokémoké garantit le paiement intégral au marchand. Le risque de crédit est porté par l'institution financière partenaire.
              </p>
            </details>
            <details className="bg-white p-6 rounded-2xl shadow-sm cursor-pointer group">
              <summary className="font-bold flex justify-between items-center list-none">
                Quelles sont les conditions pour un client ?
                <i className="fa-solid fa-chevron-down group-open:rotate-180 transition"></i>
              </summary>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                Le client doit être âgé de plus de 18 ans, résider dans le pays d'opération et justifier d'un revenu stable ou d'un compte bancaire actif auprès d'une institution partenaire.
              </p>
            </details>
            <details className="bg-white p-6 rounded-2xl shadow-sm cursor-pointer group">
              <summary className="font-bold flex justify-between items-center list-none">
                Le simulateur inclut-il tous les frais ?
                <i className="fa-solid fa-chevron-down group-open:rotate-180 transition"></i>
              </summary>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                Oui, notre simulateur prend en compte le TAEG légal de 13% ainsi que les frais de dossier fixes de 5%. Aucun frais caché ne sera appliqué par la suite.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter">Prêt à propulser vos ventes ?</h2>
            <p className="text-gray-500 mb-8">Remplissez le formulaire pour recevoir une documentation personnalisée ou demander une démo du dashboard partenaire.</p>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center"><i className="fa-solid fa-envelope"></i></div>
                <span className="font-bold">contact@mokemoke.com</span>
              </div>
            </div>
          </div>
          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="Nom complet" className="w-full px-6 py-4 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-primary/20 transition" />
              <input type="email" placeholder="Email pro" className="w-full px-6 py-4 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-primary/20 transition" />
            </div>
            <input type="text" placeholder="Nom de l'entreprise" className="w-full px-6 py-4 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-primary/20 transition" />
            <textarea rows="4" placeholder="Votre message" className="w-full px-6 py-4 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-primary/20 transition"></textarea>
            <button className="w-full bg-primary text-white py-5 rounded-xl font-black uppercase tracking-widest shadow-xl hover:opacity-90 transition">Envoyer ma demande</button>
          </form>
        </div>
      </section>

      <footer className="bg-white py-12 border-t border-gray-100 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="font-arista text-3xl text-primary lowercase tracking-tighter mb-6 md:mb-0">mokémoké</div>
            <div className="flex space-x-8 opacity-40 grayscale">
              <span className="font-black italic">RAWBANK</span>
              <span className="font-black italic">EQUITY BCDC</span>
              <span className="font-black italic">FINCA</span>
              <span className="font-black italic">ADVANS</span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold text-gray-400 tracking-widest">
            <p>&copy; 2026 Minerve Tech. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition">Privacy</a>
              <a href="#" className="hover:text-primary transition">Legal</a>
              <a href="#" className="hover:text-primary transition">API Docs</a>
              <a href="https://github.com/anthropics/claude-code" target="_blank" rel="noopener" className="hover:text-primary transition">Built with Claude Code</a>
              <a href="https://github.com/thedotmack/claude-mem" target="_blank" rel="noopener" className="hover:text-primary transition">claude-mem</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
