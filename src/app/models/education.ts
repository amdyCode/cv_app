import { FormControl } from "@angular/forms";

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface EducationForm {
  id: FormControl<string | null>;
  degree: FormControl<string | null>;
  institution: FormControl<string | null>;
  period: FormControl<string | null>;
}
