"use client";

import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { pricing } from "@/data/pricing";
import {
  appFeatures,
  appKinds,
  budgets,
  callbackSlots,
  commitments,
  contactMethods,
  establishmentTypes,
  goals,
  platforms,
  socialPlatforms,
  toOptions,
  websiteKinds,
  websiteOptions,
  type QuoteFormData,
} from "@/lib/schemas";
import { formatEUR } from "@/lib/utils";
import {
  CheckboxChips,
  ChoiceCards,
  NumberStepper,
  StepTitle,
  Toggle,
  useFieldError,
} from "./fields";

const eur = formatEUR;
const perMonth = (n: number) => `${eur(n)} / mois`;

/* ───────────── 1. Établissement ───────────── */
export function StepEstablishment() {
  const { register } = useFormContext<QuoteFormData>();
  const hasWebsite = useWatch<QuoteFormData, "establishment.hasWebsite">({
    name: "establishment.hasWebsite",
  });
  const hasSocial = useWatch<QuoteFormData, "establishment.hasSocial">({
    name: "establishment.hasSocial",
  });
  const cityError = useFieldError("establishment.city");
  const websiteUrlError = useFieldError("establishment.websiteUrl");
  const socialUrlError = useFieldError("establishment.socialUrl");

  return (
    <div className="flex flex-col gap-8">
      <StepTitle
        title="Votre établissement"
        description="Pour adapter nos recommandations à votre réalité."
      />
      <ChoiceCards
        name="establishment.type"
        legend="Type d'établissement"
        required
        columns={3}
        choices={Object.entries(establishmentTypes).map(([value, label]) => ({ value, label }))}
      />
      <div className="grid gap-5 sm:grid-cols-3">
        <NumberStepper
          name="establishment.locations"
          label="Nombre d'établissements"
          min={1}
          max={100}
        />
        <NumberStepper
          name="establishment.covers"
          label="Couverts (par établissement)"
          min={0}
          max={5000}
          step={10}
        />
        <Input
          label="Ville"
          required
          placeholder="Ex. Lyon"
          autoComplete="address-level2"
          error={cityError}
          {...register("establishment.city")}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Toggle name="establishment.hasWebsite" label="J'ai déjà un site internet" />
          {hasWebsite ? (
            <Input
              label="Lien de votre site"
              placeholder="https://"
              inputMode="url"
              error={websiteUrlError}
              {...register("establishment.websiteUrl")}
            />
          ) : null}
        </div>
        <div className="flex flex-col gap-3">
          <Toggle name="establishment.hasSocial" label="Je suis déjà sur les réseaux sociaux" />
          {hasSocial ? (
            <Input
              label="Lien de votre compte principal"
              placeholder="instagram.com/…"
              inputMode="url"
              error={socialUrlError}
              {...register("establishment.socialUrl")}
            />
          ) : null}
        </div>
      </div>
      <CheckboxChips
        name="establishment.goals"
        legend="Vos objectifs principaux"
        hint="Plusieurs choix possibles"
        required
        choices={Object.entries(goals).map(([value, label]) => ({ value, label }))}
      />
    </div>
  );
}

/* ───────────── 2. Site web ───────────── */
export function StepWebsite() {
  const mode = useWatch<QuoteFormData, "website.mode">({ name: "website.mode" });
  const kind = useWatch<QuoteFormData, "website.kind">({ name: "website.kind" });
  const options = useWatch<QuoteFormData, "website.options">({ name: "website.options" }) ?? [];
  const P = pricing.website;
  const included: readonly string[] = P.includedOptions[kind] ?? [];
  const factor = mode === "redesign" ? P.redesignFactor : 1;

  const optionPrice = (key: keyof typeof websiteOptions): string => {
    if (included.includes(key)) return "Inclus";
    if (key === "multilingual") return `${eur(P.perLanguage)} / langue`;
    if (key === "copywriting") return `${eur(P.copywritingPerPage)} / page`;
    return eur(P.options[key]);
  };

  return (
    <div className="flex flex-col gap-8">
      <StepTitle
        title="Site web"
        description="Vitrine, réservation ou commande en ligne : quel site vous faut-il ?"
      />
      <ChoiceCards
        name="website.mode"
        legend="Votre besoin"
        columns={3}
        choices={[
          {
            value: "none",
            label: "Aucun site",
            description: "Je n'en ai pas besoin pour l'instant",
          },
          { value: "creation", label: "Création", description: "Un nouveau site sur mesure" },
          {
            value: "redesign",
            label: "Refonte",
            description: "Moderniser mon site existant",
            badge: "-20 %",
          },
        ]}
      />
      {mode !== "none" ? (
        <>
          <ChoiceCards
            name="website.kind"
            legend="Type de site"
            columns={3}
            choices={(Object.keys(websiteKinds) as Array<keyof typeof websiteKinds>).map((k) => ({
              value: k,
              label: websiteKinds[k],
              description:
                k === "vitrine"
                  ? "Carte, photos, horaires, accès"
                  : k === "reservation"
                    ? "Vitrine + réservation de table en ligne"
                    : "Panier, paiement, click & collect / livraison",
              price: `dès ${eur(P.base[k] * factor)}`,
            }))}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <NumberStepper
              name="website.pages"
              label="Nombre de pages"
              min={1}
              max={50}
              hint={`${P.includedPages[kind]} pages incluses, puis ${eur(P.extraPage)} par page`}
            />
            {options.includes("multilingual") ? (
              <NumberStepper
                name="website.languages"
                label="Langues supplémentaires"
                min={1}
                max={10}
                hint={`En plus du français · ${eur(P.perLanguage)} par langue`}
              />
            ) : null}
          </div>
          <CheckboxChips
            name="website.options"
            legend="Fonctionnalités et options"
            variant="card"
            choices={(Object.keys(websiteOptions) as Array<keyof typeof websiteOptions>).map(
              (k) => ({
                value: k,
                label: websiteOptions[k],
                price: optionPrice(k),
              }),
            )}
          />
        </>
      ) : null}
    </div>
  );
}

/* ───────────── 3. Applications ───────────── */
export function StepApps() {
  const { setValue, getValues } = useFormContext<QuoteFormData>();
  const apps = useWatch<QuoteFormData, "apps.apps">({ name: "apps.apps" }) ?? [];
  const multi = useWatch<QuoteFormData, "apps.multiRestaurant">({ name: "apps.multiRestaurant" });
  const P = pricing.apps;

  // Pré-remplit le nombre d'établissements depuis l'étape 1 lors de l'activation du multi-restaurants
  useEffect(() => {
    if (multi) {
      const locations = getValues("establishment.locations");
      if (
        typeof locations === "number" &&
        locations >= 2 &&
        getValues("apps.restaurantCount") < 2
      ) {
        setValue("apps.restaurantCount", locations);
      }
    }
  }, [multi, getValues, setValue]);

  const descriptions: Record<keyof typeof appKinds, string> = {
    client: "Commande, paiement, suivi, fidélité, notifications",
    kitchen: "Écran cuisine : commandes en temps réel, statuts",
    driver: "Missions, itinéraire, statuts, preuve de livraison",
    admin: "Menu, prix, stocks, promotions, utilisateurs",
    manager: "Tableaux de bord, chiffre d'affaires, statistiques",
  };

  return (
    <div className="flex flex-col gap-8">
      <StepTitle
        title="Applications mobiles"
        description="Un écosystème d'apps connectées entre elles. Passez cette étape si vous n'en avez pas besoin."
      />
      <CheckboxChips
        name="apps.apps"
        legend="Applications souhaitées"
        hint={`Remise de 10 % dès ${pricing.rules.bundleAppsThreshold} applications`}
        variant="card"
        choices={(Object.keys(appKinds) as Array<keyof typeof appKinds>).map((k) => ({
          value: k,
          label: appKinds[k],
          description: descriptions[k],
          price: eur(P.base[k]),
        }))}
      />
      {apps.length > 0 ? (
        <>
          <CheckboxChips
            name="apps.platforms"
            legend="Plateformes"
            hint={`1 plateforme incluse, puis +${P.extraPlatformFactor * 100} % du prix des apps par plateforme`}
            required
            choices={toOptions(platforms)}
          />
          <CheckboxChips
            name="apps.features"
            legend="Fonctionnalités"
            variant="card"
            choices={(Object.keys(appFeatures) as Array<keyof typeof appFeatures>).map((k) => ({
              value: k,
              label: appFeatures[k],
              price: eur(P.features[k]),
            }))}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Toggle
              name="apps.multiRestaurant"
              label="Option multi-restaurants"
              description="Un seul système pour plusieurs établissements ou une franchise"
              price={`${eur(P.multiRestaurantSetup)} + ${eur(P.multiRestaurantPerSite)} / établissement (dégressif)`}
            />
            {multi ? (
              <NumberStepper
                name="apps.restaurantCount"
                label="Nombre d'établissements"
                min={2}
                max={100}
              />
            ) : null}
          </div>
          <p className="rounded-2xl bg-primary/20 p-4 text-sm text-ink">
            Hébergement, maintenance et mises à jour : {perMonth(P.hostingMonthly)} par
            établissement (tarif dégressif).
          </p>
        </>
      ) : null}
    </div>
  );
}

/* ───────────── 4. Réseaux sociaux ───────────── */
export function StepSocial() {
  const management = useWatch<QuoteFormData, "social.management">({ name: "social.management" });
  const ads = useWatch<QuoteFormData, "social.ads">({ name: "social.ads" });
  const videos = useWatch<QuoteFormData, "social.videosPerMonth">({
    name: "social.videosPerMonth",
  });
  const S = pricing.social;

  return (
    <div className="flex flex-col gap-8">
      <StepTitle
        title="Réseaux sociaux"
        description="Création de comptes, contenus, tournages et animation."
      />
      <CheckboxChips
        name="social.accountCreation"
        legend="Création / optimisation de comptes"
        hint={`${eur(S.accountCreation)} par plateforme`}
        choices={toOptions(socialPlatforms)}
      />
      <Toggle
        name="social.management"
        label="Gestion mensuelle de vos réseaux"
        description="Stratégie, calendrier éditorial, création et publication des contenus"
        price={`Forfait ${perMonth(S.managementMonthly)} + contenus ci-dessous`}
      />
      {management ? (
        <div className="grid gap-6 rounded-3xl bg-white/50 p-5 sm:grid-cols-2">
          <NumberStepper
            name="social.postsPerMonth"
            label="Posts / carrousels par mois"
            min={0}
            max={60}
            unitPrice={S.perPost}
          />
          <NumberStepper
            name="social.videosPerMonth"
            label="Vidéos courtes par mois"
            min={0}
            max={30}
            unitPrice={S.perVideo}
          />
          <NumberStepper
            name="social.storiesPerWeek"
            label="Stories par semaine"
            min={0}
            max={30}
            unitPrice={S.perStory}
          />
          <NumberStepper
            name="social.shootingHalfDays"
            label="Tournage sur place (½ journées / mois)"
            min={0}
            max={8}
            unitPrice={S.shootingHalfDay}
          />
          {videos > 0 ? (
            <div className="sm:col-span-2">
              <Toggle
                name="social.videoEditing"
                label="Montage vidéo professionnel"
                description="Sous-titres, musique tendance, habillage à vos couleurs"
                price={`${eur(S.perVideoEditing)} par vidéo`}
              />
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Toggle
          name="social.community"
          label="Réponses aux commentaires et messages"
          description="Animation de la communauté au quotidien"
          price={perMonth(S.communityMonthly)}
        />
        <Toggle
          name="social.ads"
          label="Publicité payante"
          description="Création et pilotage des campagnes Meta / TikTok"
          price={`${perMonth(S.adsManagementMonthly)} (hors budget pub)`}
        />
      </div>
      {ads ? (
        <NumberStepper
          name="social.adBudget"
          label="Budget publicitaire mensuel envisagé (€)"
          min={0}
          max={100000}
          step={50}
          hint="Payé directement aux plateformes, non inclus dans le devis"
        />
      ) : null}
    </div>
  );
}

/* ───────────── 5. SEO & performances ───────────── */
export function StepSeo() {
  const O = pricing.seo;
  return (
    <div className="flex flex-col gap-8">
      <StepTitle
        title="SEO & performances"
        description="Être trouvé sur Google, et suivre ce qui marche."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Toggle
          name="seo.audit"
          label="Audit SEO complet"
          description="État des lieux technique, contenu et local"
          price={eur(O.audit)}
        />
        <Toggle
          name="seo.gbp"
          label="Optimisation Google Business Profile"
          description="Fiche complète, photos, catégories, attributs"
          price={`${eur(O.gbpOptimization)} par établissement`}
        />
        <Toggle
          name="seo.local"
          label="SEO local"
          description="Avis, citations locales, mots-clés « restaurant + ville »"
          price={`${perMonth(O.localMonthly)} par établissement`}
        />
        <Toggle
          name="seo.reporting"
          label="Suivi des performances"
          description="Tableau de bord + rapport et recommandations mensuels"
          price={perMonth(O.reportingMonthly)}
        />
        <Toggle
          name="seo.maintenance"
          label="Hébergement et maintenance du site"
          description="Mises à jour, sauvegardes, sécurité, petites modifications"
          price={`${perMonth(O.maintenanceMonthly.standard)} (${perMonth(O.maintenanceMonthly.ecommerce)} en e-commerce)`}
        />
      </div>
      <NumberStepper
        name="seo.articlesPerMonth"
        label="Articles de blog optimisés par mois"
        min={0}
        max={20}
        unitPrice={O.perArticle}
      />
    </div>
  );
}

/* ───────────── 6. Calendrier & budget ───────────── */
export function StepPlanning({ emptyError }: { emptyError?: string }) {
  const { register } = useFormContext<QuoteFormData>();
  const today = new Date().toISOString().slice(0, 10);
  const budgetError = useFieldError("planning.budget");
  return (
    <div className="flex flex-col gap-8">
      <StepTitle
        title="Calendrier & budget"
        description="Pour planifier votre projet au bon rythme."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          type="date"
          label="Date de lancement souhaitée"
          min={today}
          hint="Facultatif"
          {...register("planning.launchDate")}
        />
        <Select
          label="Budget envisagé"
          required
          placeholder="Choisir une tranche"
          options={toOptions(budgets)}
          error={budgetError}
          {...register("planning.budget")}
        />
      </div>
      <ChoiceCards
        name="planning.urgency"
        legend="Niveau d'urgence"
        columns={2}
        choices={[
          { value: "standard", label: "Standard", description: "Planning habituel" },
          {
            value: "express",
            label: "Express",
            description: "Équipe renforcée, délais réduits d'environ 30 %",
            badge: `+${pricing.rules.expressSurcharge * 100} %`,
          },
        ]}
      />
      <ChoiceCards
        name="planning.commitment"
        legend="Engagement sur les abonnements mensuels"
        columns={3}
        choices={(Object.keys(commitments) as Array<keyof typeof commitments>).map((k) => ({
          value: k,
          label: k === "none" ? "Sans engagement" : `${k} mois`,
          badge: k === "none" ? undefined : `-${pricing.rules.commitmentDiscount[k] * 100} %`,
        }))}
      />
      {emptyError ? (
        <p role="alert" className="rounded-2xl bg-accent/40 p-4 text-sm font-semibold text-ink">
          {emptyError}
        </p>
      ) : null}
    </div>
  );
}

/* ───────────── 7. Coordonnées ───────────── */
export function StepContact() {
  const { register } = useFormContext<QuoteFormData>();
  const consentError = useFieldError("contact.consent");
  const errors = {
    name: useFieldError("contact.name"),
    business: useFieldError("contact.business"),
    email: useFieldError("contact.email"),
    phone: useFieldError("contact.phone"),
    message: useFieldError("contact.message"),
  };
  return (
    <div className="flex flex-col gap-6">
      <StepTitle
        title="Vos coordonnées"
        description="Pour vous envoyer votre devis et en discuter avec vous."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Nom et prénom"
          required
          autoComplete="name"
          error={errors.name}
          {...register("contact.name")}
        />
        <Input
          label="Nom de l'établissement"
          required
          autoComplete="organization"
          error={errors.business}
          {...register("contact.business")}
        />
        <Input
          type="email"
          label="Email"
          required
          autoComplete="email"
          error={errors.email}
          {...register("contact.email")}
        />
        <Input
          type="tel"
          label="Téléphone"
          required
          autoComplete="tel"
          error={errors.phone}
          {...register("contact.phone")}
        />
        <Select
          label="Moyen de contact préféré"
          options={toOptions(contactMethods)}
          {...register("contact.preferredContact")}
        />
        <Select
          label="Créneau de rappel"
          options={toOptions(callbackSlots)}
          {...register("contact.callbackSlot")}
        />
      </div>
      <Textarea
        label="Message libre"
        placeholder="Parlez-nous de votre établissement, de vos envies, de vos contraintes…"
        error={errors.message}
        {...register("contact.message")}
      />
      <div>
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-white/60 p-4 text-sm text-ink">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 accent-ink"
            aria-invalid={consentError ? true : undefined}
            {...register("contact.consent")}
          />
          <span>
            J&apos;accepte que Cuisine&amp;Contenu utilise ces informations pour me recontacter au
            sujet de ma demande. Aucune utilisation commerciale tierce.{" "}
            <a
              href="/confidentialite"
              target="_blank"
              className="font-semibold underline underline-offset-2"
            >
              Politique de confidentialité
            </a>{" "}
            <span aria-hidden>*</span>
          </span>
        </label>
        {consentError ? (
          <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-ink">
            <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-accent" />
            {consentError}
          </p>
        ) : null}
      </div>
    </div>
  );
}
