import { FormArray, FormControl, FormGroup, Validators } from "@angular/forms";
import { CvFormModel } from "../models/cv";
import { PersonalInfoForm } from "../models/personal-info";
import { ExperienceForm } from "../models/experience";
import { ProjectForm } from "../models/project";
import { EducationForm } from "../models/education";
import { SkillGroupForm, SoftSkillForm } from "../models/skill";
import { LanguageForm } from "../models/language";

export const DEFAULT_JSON_TEMPLATE = JSON.stringify({
  themeColor: "#082ee7",
  personalInfo: {
    fullName: "Marie Dupont",
    jobTitle: "Développeuse Web & Mobile",
    age: 26,
    email: "marie.dupont@example.com",
    phonePrefix: "FR",
    phone: "06 98 76 54 32",
    github: "https://github.com/mariedupont",
    social: "https://linkedin.com/in/mariedupont",
    portfolio: "https://marie-dupont.dev",
    summary: "Développeuse web et mobile passionnée par la création d'interfaces soignées et performantes. Habituée à travailler en équipe agile, j'aime transformer un besoin métier en produit simple et fiable. Une sélection de projets est présentée ici, les autres sont disponibles sur mon portfolio."
  },
  experiences: [
    {
      position: "Développeuse Web & Mobile",
      company: "Agence de e-commerce et marketing digital",
      location: "Lyon, France",
      startDate: "2023-03-01",
      endDate: "",
      description: "Création et évolution de boutiques en ligne pour des clients du secteur retail\nIntégration de maquettes responsives et optimisation du temps de chargement\nMise en place de tableaux de bord de suivi des ventes pour les équipes marketing\nRevue de code et accompagnement des développeurs juniors"
    },
    {
      position: "Développeuse Front-end Stagiaire",
      company: "Start-up spécialisée dans la santé connectée",
      location: "Remote",
      startDate: "2022-06-01",
      endDate: "2022-12-31",
      description: "Développement de l'interface d'une application de suivi du sommeil\nRédaction de tests unitaires et correction d'anomalies remontées par les utilisateurs"
    }
  ],
  projects: [
    {
      title: "Application de réservation de salles de sport",
      technologies: "React Native, Node.js, MongoDB, Stripe",
      description: "Conception d'une application permettant de réserver et payer des cours collectifs\nGestion des notifications push et des annulations de dernière minute\nPublication sur l'App Store et le Play Store",
      link: "https://github.com/mariedupont/gym-booking"
    },
    {
      title: "Tableau de bord de suivi énergétique",
      technologies: "Vue.js, TypeScript, Chart.js, Firebase",
      description: "Visualisation en temps réel de la consommation électrique d'un foyer\nCréation de graphiques interactifs et d'alertes de dépassement de seuil",
      link: ""
    }
  ],
  education: [
    {
      degree: "Master Informatique, parcours Développement Web",
      institution: "Université de Lyon",
      period: "2021 - 2023"
    },
    {
      degree: "Licence Informatique",
      institution: "Université de Grenoble",
      period: "2018 - 2021"
    }
  ],
  skills: [
    {
      category: "Web",
      items: [
        { name: "React", highlighted: true },
        { name: "Vue.js", highlighted: false },
        { name: "TypeScript", highlighted: true },
        { name: "HTML / CSS / Sass", highlighted: false }
      ]
    },
    {
      category: "Mobile",
      items: [
        { name: "React Native", highlighted: true },
        { name: "Swift", highlighted: false }
      ]
    },
    {
      category: "Données & Outils",
      items: [
        { name: "MongoDB", highlighted: false },
        { name: "Firebase", highlighted: true },
        { name: "Figma", highlighted: false },
        { name: "Git", highlighted: false }
      ]
    }
  ],
  softSkills: [
    { name: "Esprit d'équipe" },
    { name: "Créativité" },
    { name: "Rigueur" }
  ],
  languages: [
    { name: "Français", level: "Natif" },
    { name: "Anglais", level: "Courant" },
    { name: "Espagnol", level: "Intermédiaire" }
  ]
}, null, 2);

export const cvForm = new FormGroup<CvFormModel>({
  themeColor: new FormControl<string | null>('#082ee7'),
  personalInfo: new FormGroup<PersonalInfoForm>({
    fullName: new FormControl<string | null>(''),
    jobTitle: new FormControl<string | null>(''),
    photoUrl: new FormControl<string | null>(''),
    age: new FormControl<number | null>(null),
    email: new FormControl<string | null>(''),
    phonePrefix: new FormControl<string | null>('FR'),
    phone: new FormControl<string | null>(''),
    github: new FormControl<string | null>('', [Validators.pattern(/^https:\/\/github\.com\/.+/)]),
    social: new FormControl<string | null>('', [Validators.pattern(/^https:\/\/(www\.)?linkedin\.com\/.+/)]),
    portfolio: new FormControl<string | null>(''),
    summary: new FormControl<string | null>('')
  }),
  experiences: new FormArray<FormGroup<ExperienceForm>>([]),
  projects: new FormArray<FormGroup<ProjectForm>>([]),
  education: new FormArray<FormGroup<EducationForm>>([]),
  skills: new FormArray<FormGroup<SkillGroupForm>>([]),
  softSkills: new FormArray<FormGroup<SoftSkillForm>>([]),
  languages: new FormArray<FormGroup<LanguageForm>>([])
});

