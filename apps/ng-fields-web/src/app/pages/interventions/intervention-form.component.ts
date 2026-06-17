import { Component, signal, inject, effect, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowLeft, lucideSave, lucideSearch, lucideUser, lucideClock, lucideWrench, lucidePackage, lucideMapPin } from '@ng-icons/lucide';

import { InterventionService, InterventionResponse, CreateInterventionRequest, UpdateInterventionRequest } from '../../services/intervention.service';
import { ClientService } from '../../services/client.service';
import { ClientResponse } from '../../models/client.model';

import { ButtonComponent } from '../../components/ui/button/button.component';
import { CardComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, CardContentComponent } from '../../components/ui/card/card.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { LabelComponent } from '../../components/ui/label/label.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';

@Component({
  selector: 'app-intervention-form',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule, ReactiveFormsModule,
    NgIcon,
    ButtonComponent,
    CardComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, CardContentComponent,
    InputComponent,
    LabelComponent,
    SkeletonComponent,
  ],
  viewProviders: [provideIcons({ lucideArrowLeft, lucideSave, lucideSearch, lucideUser, lucideClock, lucideWrench, lucidePackage, lucideMapPin })],
  template: `
    <div class="p-6 space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold tracking-tight">
          {{ isEditMode() ? 'Modifier' : 'Nouvelle' }} intervention
        </h1>
        <ui-button variant="outline" (click)="cancel()">
          <ng-icon name="lucideArrowLeft" class="h-4 w-4" />
          Retour
        </ui-button>
      </div>

      @if (loading()) {
        <div class="space-y-4">
          @for (_ of [1,2,3]; track _) {
            <ui-card>
              <ui-card-content class="p-6 space-y-4">
                <ui-skeleton class="h-5 w-48" />
                <div class="grid grid-cols-2 gap-4">
                  <ui-skeleton class="h-10 w-full" />
                  <ui-skeleton class="h-10 w-full" />
                  <ui-skeleton class="h-10 w-full" />
                  <ui-skeleton class="h-10 w-full" />
                </div>
              </ui-card-content>
            </ui-card>
          }
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6">
          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucideUser" class="h-5 w-5 inline mr-2" />
                Client
              </ui-card-title>
              <ui-card-description>Sélectionnez le client associé à l'intervention</ui-card-description>
            </ui-card-header>
            <ui-card-content>
              <div class="relative">
                <ui-label for="clientSearch">Rechercher un client</ui-label>
                <div class="relative mt-1.5">
                  <ng-icon name="lucideSearch" class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <ui-input
                    id="clientSearch"
                    placeholder="Nom du client..."
                    class="pl-10"
                    [ngModel]="clientSearchTerm()"
                    (ngModelChange)="onClientSearch($event)"
                    [ngModelOptions]="{standalone: true}"
                  />
                </div>
                @if (clientResults().length > 0) {
                  <div class="absolute z-10 mt-1 w-full rounded-md border bg-background shadow-md">
                    @for (client of clientResults(); track client.id) {
                      <button
                        type="button"
                        class="w-full px-3 py-2 text-left text-sm hover:bg-accent transition-colors"
                        (click)="selectClient(client)"
                      >
                        <span class="font-medium">{{ client.companyName }}</span>
                        @if (client.city) {
                          <span class="text-muted-foreground ml-2">- {{ client.city }}</span>
                        }
                      </button>
                    }
                  </div>
                }
              </div>
              @if (selectedClient()) {
                <div class="mt-3 flex items-center gap-3 rounded-md border bg-muted/30 p-3">
                  <ng-icon name="lucideUser" class="h-5 w-5 text-primary" />
                  <div>
                    <p class="text-sm font-medium">{{ selectedClient()!.companyName }}</p>
                    @if (selectedClient()!.address || selectedClient()!.city) {
                      <p class="text-xs text-muted-foreground">
                        {{ selectedClient()!.address }}{{ selectedClient()!.address && selectedClient()!.city ? ', ' : '' }}{{ selectedClient()!.city }}
                      </p>
                    }
                  </div>
                </div>
              }
            </ui-card-content>
          </ui-card>

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucideClock" class="h-5 w-5 inline mr-2" />
                Informations générales
              </ui-card-title>
              <ui-card-description>Date, type et technicien de l'intervention</ui-card-description>
            </ui-card-header>
            <ui-card-content>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <ui-label for="date">Date *</ui-label>
                  <ui-input id="date" type="date" formControlName="date" class="mt-1.5" />
                  @if (form.get('date')?.invalid && form.get('date')?.touched) {
                    <p class="text-xs text-destructive mt-1">La date est requise</p>
                  }
                </div>
                <div>
                  <ui-label for="type">Type</ui-label>
                  <ui-input id="type" formControlName="type" placeholder="Type d'intervention" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="technicianId">Technicien</ui-label>
                  <ui-input id="technicianId" formControlName="technicianId" placeholder="ID du technicien" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="durationMinutes">Durée (minutes)</ui-label>
                  <ui-input id="durationMinutes" type="number" formControlName="durationMinutes" placeholder="120" class="mt-1.5" />
                </div>
              </div>
            </ui-card-content>
          </ui-card>

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucideClock" class="h-5 w-5 inline mr-2" />
                Timeline
              </ui-card-title>
              <ui-card-description>Horaires de l'intervention</ui-card-description>
            </ui-card-header>
            <ui-card-content>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <ui-label for="departureTime">Départ</ui-label>
                  <ui-input id="departureTime" type="time" formControlName="departureTime" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="arrivalTime">Arrivée</ui-label>
                  <ui-input id="arrivalTime" type="time" formControlName="arrivalTime" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="interventionStartTime">Début intervention</ui-label>
                  <ui-input id="interventionStartTime" type="time" formControlName="interventionStartTime" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="interventionEndTime">Fin intervention</ui-label>
                  <ui-input id="interventionEndTime" type="time" formControlName="interventionEndTime" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="returnTime">Retour</ui-label>
                  <ui-input id="returnTime" type="time" formControlName="returnTime" class="mt-1.5" />
                </div>
              </div>
            </ui-card-content>
          </ui-card>

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucideWrench" class="h-5 w-5 inline mr-2" />
                Description
              </ui-card-title>
              <ui-card-description>Problème, diagnostic et travaux effectués</ui-card-description>
            </ui-card-header>
            <ui-card-content class="space-y-4">
              <div>
                <ui-label for="problemDesc">Description du problème</ui-label>
                <textarea
                  id="problemDesc"
                  formControlName="problemDesc"
                  rows="3"
                  class="mt-1.5 flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="Description du problème constaté..."
                ></textarea>
              </div>
              <div>
                <ui-label for="diagnosis">Diagnostic</ui-label>
                <textarea
                  id="diagnosis"
                  formControlName="diagnosis"
                  rows="3"
                  class="mt-1.5 flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="Diagnostic établi..."
                ></textarea>
              </div>
              <div>
                <ui-label for="workDone">Travaux effectués</ui-label>
                <textarea
                  id="workDone"
                  formControlName="workDone"
                  rows="3"
                  class="mt-1.5 flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="Travaux réalisés..."
                ></textarea>
              </div>
              <div>
                <ui-label for="openProjectTicketId">Ticket OpenProject</ui-label>
                <ui-input id="openProjectTicketId" formControlName="openProjectTicketId" placeholder="#1234" class="mt-1.5" />
              </div>
            </ui-card-content>
          </ui-card>

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucidePackage" class="h-5 w-5 inline mr-2" />
                Équipement
              </ui-card-title>
              <ui-card-description>Informations sur l'équipement concerné</ui-card-description>
            </ui-card-header>
            <ui-card-content>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <ui-label for="equipmentType">Type</ui-label>
                  <ui-input id="equipmentType" formControlName="equipmentType" placeholder="Type d'équipement" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="equipmentBrand">Marque</ui-label>
                  <ui-input id="equipmentBrand" formControlName="equipmentBrand" placeholder="Marque" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="equipmentModel">Modèle</ui-label>
                  <ui-input id="equipmentModel" formControlName="equipmentModel" placeholder="Modèle" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="equipmentSerial">N° de série</ui-label>
                  <ui-input id="equipmentSerial" formControlName="equipmentSerial" placeholder="Numéro de série" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="equipmentLocation">Localisation</ui-label>
                  <ui-input id="equipmentLocation" formControlName="equipmentLocation" placeholder="Localisation" class="mt-1.5" />
                </div>
              </div>
            </ui-card-content>
          </ui-card>

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucideMapPin" class="h-5 w-5 inline mr-2" />
                GPS
              </ui-card-title>
              <ui-card-description>Coordonnées GPS du site d'intervention</ui-card-description>
            </ui-card-header>
            <ui-card-content>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <ui-label for="gpsLatitude">Latitude</ui-label>
                  <ui-input id="gpsLatitude" type="number" step="any" formControlName="gpsLatitude" placeholder="48.8566" class="mt-1.5" />
                </div>
                <div>
                  <ui-label for="gpsLongitude">Longitude</ui-label>
                  <ui-input id="gpsLongitude" type="number" step="any" formControlName="gpsLongitude" placeholder="2.3522" class="mt-1.5" />
                </div>
              </div>
            </ui-card-content>
          </ui-card>

          <div class="flex justify-end gap-2">
            <ui-button variant="outline" type="button" (click)="cancel()">Annuler</ui-button>
            <ui-button type="submit" [disabled]="form.invalid || submitting()">
              @if (submitting()) {
                <span class="flex items-center gap-2">
                  <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Enregistrement...
                </span>
              } @else {
                <ng-icon name="lucideSave" class="h-4 w-4" />
                {{ isEditMode() ? 'Enregistrer' : 'Créer' }}
              }
            </ui-button>
          </div>
        </form>
      }
    </div>
  `,
})
export class InterventionFormComponent implements OnInit {
  private readonly interventionService = inject(InterventionService);
  private readonly clientService = inject(ClientService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  readonly isEditMode = signal(false);
  readonly loading = signal(false);
  readonly submitting = signal(false);
  readonly interventionId = signal<string | null>(null);

  readonly clientSearchTerm = signal('');
  readonly clientResults = signal<ClientResponse[]>([]);
  readonly selectedClient = signal<ClientResponse | null>(null);

  readonly form: FormGroup;

  private readonly clientSearch$ = new Subject<string>();

  constructor() {
    this.form = this.fb.group({
      date: ['', Validators.required],
      type: [''],
      technicianId: [''],
      departureTime: [''],
      arrivalTime: [''],
      interventionStartTime: [''],
      interventionEndTime: [''],
      returnTime: [''],
      durationMinutes: [null as number | null],
      problemDesc: [''],
      openProjectTicketId: [''],
      diagnosis: [''],
      workDone: [''],
      equipmentType: [''],
      equipmentBrand: [''],
      equipmentModel: [''],
      equipmentSerial: [''],
      equipmentLocation: [''],
      gpsLatitude: [null as number | null],
      gpsLongitude: [null as number | null],
    });

    this.clientSearch$.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      switchMap(query => this.clientService.search(query)),
    ).subscribe(results => {
      this.clientResults.set(results);
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.interventionId.set(id);
      this.loading.set(true);
      this.interventionService.getById(id).subscribe(intervention => {
        if (intervention && intervention.id) {
          this.populateForm(intervention);
        }
        this.loading.set(false);
      });
    }
  }

  private populateForm(intervention: InterventionResponse): void {
    this.form.patchValue({
      date: intervention.date ? intervention.date.substring(0, 10) : '',
      type: intervention.type || '',
      technicianId: intervention.technicianId || '',
      departureTime: intervention.departureTime || '',
      arrivalTime: intervention.arrivalTime || '',
      interventionStartTime: intervention.interventionStartTime || '',
      interventionEndTime: intervention.interventionEndTime || '',
      returnTime: intervention.returnTime || '',
      durationMinutes: intervention.durationMinutes ?? null,
      problemDesc: intervention.problemDesc || '',
      openProjectTicketId: intervention.openProjectTicketId || '',
      diagnosis: intervention.diagnosis || '',
      workDone: intervention.workDone || '',
      equipmentType: intervention.equipmentType || '',
      equipmentBrand: intervention.equipmentBrand || '',
      equipmentModel: intervention.equipmentModel || '',
      equipmentSerial: intervention.equipmentSerial || '',
      equipmentLocation: intervention.equipmentLocation || '',
      gpsLatitude: intervention.gpsLatitude ?? null,
      gpsLongitude: intervention.gpsLongitude ?? null,
    });

    if (intervention.clientId || intervention.clientName) {
      this.selectedClient.set({
        id: intervention.clientId,
        companyName: intervention.clientName || '',
        email: '',
        address: intervention.clientAddress,
        city: intervention.clientCity,
        postalCode: intervention.clientPostalCode,
        country: intervention.clientCountry,
        activityArea: intervention.clientActivityArea,
        status: 'ACTIVE',
        createdAt: '',
        updatedAt: '',
      });
    }
  }

  onClientSearch(value: string): void {
    this.clientSearchTerm.set(value);
    if (value.length >= 2) {
      this.clientSearch$.next(value);
    } else {
      this.clientResults.set([]);
    }
  }

  selectClient(client: ClientResponse): void {
    this.selectedClient.set(client);
    this.clientResults.set([]);
    this.clientSearchTerm.set(client.companyName);
  }

  onSubmit(): void {
    if (this.form.invalid || !this.selectedClient()) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const clientId = this.selectedClient()!.id;

    this.submitting.set(true);

    if (this.isEditMode()) {
      const req: UpdateInterventionRequest = {
        date: raw.date || undefined,
        type: raw.type || undefined,
        technicianId: raw.technicianId || undefined,
        clientId,
        departureTime: raw.departureTime || undefined,
        arrivalTime: raw.arrivalTime || undefined,
        interventionStartTime: raw.interventionStartTime || undefined,
        interventionEndTime: raw.interventionEndTime || undefined,
        returnTime: raw.returnTime || undefined,
        durationMinutes: raw.durationMinutes ?? undefined,
        problemDesc: raw.problemDesc || undefined,
        openProjectTicketId: raw.openProjectTicketId || undefined,
        diagnosis: raw.diagnosis || undefined,
        workDone: raw.workDone || undefined,
        equipmentType: raw.equipmentType || undefined,
        equipmentBrand: raw.equipmentBrand || undefined,
        equipmentModel: raw.equipmentModel || undefined,
        equipmentSerial: raw.equipmentSerial || undefined,
        equipmentLocation: raw.equipmentLocation || undefined,
        gpsLatitude: raw.gpsLatitude ?? undefined,
        gpsLongitude: raw.gpsLongitude ?? undefined,
      };

      this.interventionService.update(this.interventionId()!, req).subscribe(result => {
        this.submitting.set(false);
        if (result && result.id) {
          this.router.navigate(['/interventions', result.id]);
        }
      });
    } else {
      const req: CreateInterventionRequest = {
        date: raw.date,
        type: raw.type || undefined,
        technicianId: raw.technicianId || undefined,
        clientId,
        departureTime: raw.departureTime || undefined,
        arrivalTime: raw.arrivalTime || undefined,
        interventionStartTime: raw.interventionStartTime || undefined,
        interventionEndTime: raw.interventionEndTime || undefined,
        returnTime: raw.returnTime || undefined,
        durationMinutes: raw.durationMinutes ?? undefined,
        problemDesc: raw.problemDesc || undefined,
        openProjectTicketId: raw.openProjectTicketId || undefined,
        diagnosis: raw.diagnosis || undefined,
        workDone: raw.workDone || undefined,
        equipmentType: raw.equipmentType || undefined,
        equipmentBrand: raw.equipmentBrand || undefined,
        equipmentModel: raw.equipmentModel || undefined,
        equipmentSerial: raw.equipmentSerial || undefined,
        equipmentLocation: raw.equipmentLocation || undefined,
        gpsLatitude: raw.gpsLatitude ?? undefined,
        gpsLongitude: raw.gpsLongitude ?? undefined,
      };

      this.interventionService.create(req).subscribe(result => {
        this.submitting.set(false);
        if (result && result.id) {
          this.router.navigate(['/interventions', result.id]);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/interventions']);
  }
}
