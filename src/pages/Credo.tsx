import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const Credo = () => {
  const { t } = useLanguage();

  // Structured data for Credo project
  const projectSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "Credo",
    "description": t("projects.credo.description"),
    "url": "https://origin.africa/projects/credo",
    "creator": {
      "@type": "Organization",
      "name": "ORIGIN"
    }
  });

  return (
    <div className="min-h-screen">
      <SEO 
        title={`${t("projects.credo.title")} — ${t("projects.credo.description")}`}
        description={t("projects.credo.description")}
        keywords="Credo, assistant financier, credit score, crédibilité financière, ORIGIN, IA Afrique"
        ogTitle={`${t("projects.credo.title")} — Assistant Financier`}
        ogDescription={t("projects.credo.description")}
        ogImage="https://lovable.dev/opengraph-image-p98pqg.png"
        ogUrl="https://origin.africa/projects/credo"
        ogType="website"
        twitterCard="summary_large_image"
        twitterTitle={`${t("projects.credo.title")} — Assistant Financier`}
        twitterDescription={t("projects.credo.description")}
        twitterImage="https://lovable.dev/opengraph-image-p98pqg.png"
        canonicalUrl="https://origin.africa/projects/credo"
        schema={projectSchema}
      />

      <div className="container mx-auto px-4 py-12 sm:py-16 md:py-20">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground">{t("nav.home")}</Link>
            </li>
            <li className="text-muted-foreground">/</li>
            <li>
              <Link to="/projects" className="hover:text-foreground">{t("nav.projects")}</Link>
            </li>
            <li className="text-muted-foreground">/</li>
            <li className="text-foreground">{t("projects.credo.title")}</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="bg-muted rounded-2xl w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center mx-auto mb-8">
            <span className="text-4xl sm:text-5xl font-bold">C</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">{t("projects.credo.title")}</h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t("projects.credo.description")}
          </p>
        </div>

        {/* Overview Section */}
        <div className="bg-muted rounded-2xl p-6 sm:p-8 md:p-12 mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Aperçu du Projet</h2>
          <p className="text-lg mb-6">
            Credo est votre assistant financier de confiance, conçu pour rendre la gestion de vos finances
            et de vos projets plus accessible et compréhensible grâce à la puissance de l'intelligence artificielle.
          </p>
          <p className="text-muted-foreground mb-6">
            Il analyse de manière transparente et sécurisée votre situation pour vous fournir un rapport clair,
            concret et précis sur votre crédibilité (credit score). Credo vous donne les clés pour améliorer votre
            santé financière et vous accompagne pas à pas dans la réalisation de tous vos projets.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Assistant Financier
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Credit Score
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              IA Personnalisée
            </span>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Sécurisé
            </span>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">Fonctionnalités Clés</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Rapport de Crédibilité</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Un calcul intelligent et personnalisé de votre score de crédit, accompagné d'explications
                  claires et concrètes pour vous aider à comprendre votre position financière.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Conseils Personnalisés</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Des recommandations sur mesure propulsées par l'IA pour optimiser vos finances,
                  réduire vos dettes et maximiser vos chances d'obtenir des financements.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Planificateur de Projets</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Définissez vos objectifs (achat de maison, création d'entreprise, études) et laissez Credo
                  bâtir un plan d'épargne et d'action réaliste et adapté à votre budget.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Sécurité Maximale</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Vos données financières sont chiffrées de bout en bout et traitées avec le plus haut niveau
                  de confidentialité et de conformité aux normes bancaires.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted rounded-2xl p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Réalisez vos ambitions avec Credo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Découvrez comment Credo peut transformer votre relation avec l'argent et vous propulser
            vers la réussite financière.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Essayer Credo
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/projects">Voir tous les projets</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Credo;