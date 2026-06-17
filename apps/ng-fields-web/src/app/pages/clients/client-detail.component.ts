import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowLeft, lucideEdit, lucideSave, lucideX,
  lucideBuilding2, lucideMail, lucidePhone, lucideMapPin, lucideFileText,
} from '@ng-icons/lucide';
import { ButtonComponent } from '../../components/ui/button/button.component';
import {
  CardComponent, CardHeaderComponent, CardTitleComponent,
  CardContentComponent,
} from '../../components/ui/card/card.component';
import { BadgeComponent } from '../../components/ui/badge/badge.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { SelectComponent } from '../../components/ui/select/select.component';
import { ClientService } from '../../services/client.service';
import { ClientRequest, ClientResponse } from '../../models/client.model';

@Component({
  selector: 'app-client-detail',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule, NgIcon,
    ButtonComponent,
    CardComponent, CardHeaderComponent, CardTitleComponent,
    CardContentComponent,
    BadgeComponent, InputComponent, SelectComponent,
  ],
  viewProviders: [provideIcons({
    lucideArrowLeft, lucideEdit, lucideSave, lucideX,
    lucideBuilding2, lucideMail, lucidePhone, lucideMapPin, lucideFileText,
  })],
  template: `
    <div class="space-y-6 p-6">
      <div class="flex items-center gap-4">
        <ui-button variant="ghost" size="icon" routerLink="/clients">
          <ng-icon name="lucideArrowLeft" class="h-5 w-5" />
        </ui-button>
        <h1 class="text-3xl font-bold tracking-tight">
          {{ isNew() ? 'Nouveau client' : isEditing ? 'Modifier le client' : client().companyName }}
        </h1>
      </div>

      @if (loading()) {
        <div class="space-y-4">
          @for (item of [1,2,3]; track item) {
            <div class="rounded-lg border bg-card p-6 shadow-sm">
              <div class="animate-pulse space-y-3">
                <div class="h-5 w-32 rounded bg-muted"></div>
                <div class="h-4 w-64 rounded bg-muted"></div>
                <div class="h-4 w-48 rounded bg-muted"></div>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ui-card>
            <ui-card-header>
              <ui-card-title class="flex items-center gap-2">
                <ng-icon name="lucideBuilding2" class="h-5 w-5" />
                Informations entreprise
              </ui-card-title>
            </ui-card-header>
            <ui-card-content class="space-y-3">
              @if (isEditing) {
                <div class="space-y-4">
                  <div>
                    <label class="text-sm font-medium mb-1 block">Raison sociale</label>
                    <ui-input formControlName="companyName" placeholder="Raison sociale" />
                  </div>
                  <div>
                    <label class="text-sm font-medium mb-1 block">Email</label>
                    <ui-input formControlName="email" type="email" placeholder="Email" />
                  </div>
                  <div>
                    <label class="text-sm font-medium mb-1 block">Téléphone</label>
                    <ui-input formControlName="phone" placeholder="Téléphone" />
                  </div>
                  <div>
                    <label class="text-sm font-medium mb-1 block">Adresse</label>
                    <ui-input formControlName="address" placeholder="Adresse" />
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="text-sm font-medium mb-1 block">Ville</label>
                      <ui-input formControlName="city" placeholder="Ville" />
                    </div>
                    <div>
                      <label class="text-sm font-medium mb-1 block">Code postal</label>
                      <ui-input formControlName="postalCode" placeholder="Code postal" />
                    </div>
                  </div>
                  <div>
                    <label class="text-sm font-medium mb-1 block">Pays</label>
                    <ui-input formControlName="country" placeholder="Pays" />
                  </div>
                </div>
              } @else {
                <div class="flex items-center gap-2 text-sm">
                  <ng-icon name="lucideBuilding2" class="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>{{ client().companyName }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <ng-icon name="lucideMail" class="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>{{ client().email }}</span>
                </div>
                @if (client().phone) {
                  <div class="flex items-center gap-2 text-sm">
                    <ng-icon name="lucidePhone" class="h-4 w-4 text-muted-foreground shrink-0" />
                    <span>{{ client().phone }}</span>
                  </div>
                }
                @if (client().address || client().city) {
                  <div class="flex items-center gap-2 text-sm">
                    <ng-icon name="lucideMapPin" class="h-4 w-4 text-muted-foreground shrink-0" />
                    <span>{{ client().address }}{{ client().address && client().city ? ', ' : '' }}{{ client().city }} {{ client().postalCode ?? '' }}</span>
                  </div>
                }
                @if (client().country) {
                  <div class="flex items-center gap-2 text-sm">
                    <ng-icon name="lucideMapPin" class="h-4 w-4 text-muted-foreground shrink-0" />
                    <span>{{ client().country }}</span>
                  </div>
                }
              }
            </ui-card-content>
          </ui-card>

          <div class="space-y-6">
            <ui-card>
              <ui-card-header>
                <ui-card-title class="flex items-center gap-2">
                  <ng-icon name="lucideFileText" class="h-5 w-5" />
                  Activité et notes
                </ui-card-title>
              </ui-card-header>
              <ui-card-content class="space-y-3">
                @if (isEditing) {
                  <div>
                    <label class="text-sm font-medium mb-1 block">Secteur d'activité</label>
                    <ui-input formControlName="activityArea" placeholder="Secteur d'activité" />
                  </div>
                  <div>
                    <label class="text-sm font-medium mb-1 block">Notes</label>
                    <ui-input formControlName="notes" placeholder="Notes" />
                  </div>
                  <div>
                    <label class="text-sm font-medium mb-1 block">Statut</label>
                    <ui-select formControlName="status" [options]="statusOptions" />
                  </div>
                } @else {
                  <div class="text-sm">
                    <span class="text-muted-foreground">Secteur d'activité :</span>
                    <p>{{ client().activityArea || 'Non renseigné' }}</p>
                  </div>
                  <div class="text-sm">
                    <span class="text-muted-foreground">Notes :</span>
                    <p>{{ client().notes || 'Aucune note' }}</p>
                  </div>
                  <div class="pt-2">
                    <ui-badge [variant]="client().status === 'ACTIVE' ? 'success' : 'secondary'">
                      {{ client().status === 'ACTIVE' ? 'Actif' : 'Inactif' }}
                    </ui-badge>
                  </div>
                }
              </ui-card-content>
            </ui-card>

            @if (!isNew()) {
              <ui-card>
                <ui-card-header>
                  <ui-card-title>Dates</ui-card-title>
                </ui-card-header>
                <ui-card-content class="space-y-2 text-sm">
                  <div>
                    <span class="text-muted-foreground">Créé le :</span>
                    <span class="ml-2">{{ formatDate(client().createdAt) }}</span>
                  </div>
                  <div>
                    <span class="text-muted-foreground">Mis à jour le :</span>
                    <span class="ml-2">{{ formatDate(client().updatedAt) }}</span>
                  </div>
                </ui-card-content>
              </ui-card>
            }
          </div>
        </div>

        <div class="flex gap-4">
          @if (isEditing) {
            <ui-button variant="default" (click)="save()" [disabled]="editForm.invalid">
              <ng-icon name="lucideSave" class="mr-2 h-4 w-4" />
              Enregistrer
            </ui-button>
            <ui-button variant="outline" (click)="cancelEdit()">
              <ng-icon name="lucideX" class="mr-2 h-4 w-4" />
              Annuler
            </ui-button>
          } @else {
            <ui-button variant="default" (click)="toggleEdit()">
              <ng-icon name="lucideEdit" class="mr-2 h-4 w-4" />
              Modifier
            </ui-button>
            <ui-button variant="outline" routerLink="/clients">
              <ng-icon name="lucideArrowLeft" class="mr-2 h-4 w-4" />
              Retour
            </ui-button>
          }
        </div>
      }
    </div>
  `,
})
export class ClientDetailComponent implements OnInit {
  private readonly clientService = inject(ClientService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly loading = signal(true);
  readonly isNew = signal(false);
  readonly client = signal<ClientResponse>({} as ClientResponse);
  isEditing = false;

  readonly statusOptions = [
    { value: 'ACTIVE', label: 'Actif' },
    { value: 'INACTIVE', label: 'Inactif' },
  ];

  editForm: FormGroup = this.fb.group({
    companyName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    address: [''],
    city: [''],
    postalCode: [''],
    country: [''],
    activityArea: [''],
    notes: [''],
    status: ['ACTIVE'],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id === 'new') {
      this.isNew.set(true);
      this.isEditing = true;
      this.loading.set(false);
    } else if (id) {
      this.clientService.getById(id).subscribe(c => {
        this.client.set(c);
        this.loading.set(false);
      });
    }
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('fr-FR');
  }

  toggleEdit(): void {
    this.isEditing = true;
    const c = this.client();
    this.editForm.patchValue({
      companyName: c.companyName,
      email: c.email,
      phone: c.phone ?? '',
      address: c.address ?? '',
      city: c.city ?? '',
      postalCode: c.postalCode ?? '',
      country: c.country ?? '',
      activityArea: c.activityArea ?? '',
      notes: c.notes ?? '',
      status: c.status,
    });
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editForm.reset();
  }

  save(): void {
    if (this.editForm.invalid) return;
    const id = this.client().id;
    const req = this.editForm.value as ClientRequest;
    if (this.isNew()) {
      this.clientService.create(req).subscribe(created => {
        this.client.set(created);
        this.isNew.set(false);
        this.isEditing = false;
        this.router.navigate(['/clients', created.id]);
      });
    } else {
      this.clientService.update(id, req).subscribe(updated => {
        this.client.set(updated);
        this.isEditing = false;
      });
    }
  }
}
