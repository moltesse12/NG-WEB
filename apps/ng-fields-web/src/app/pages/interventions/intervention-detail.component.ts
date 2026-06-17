import { Component, signal, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowLeft, lucidePencil, lucideDownload, lucideInfo, lucideUser,
  lucidePackage, lucideClock, lucideFileText, lucideImage, lucidePlus,
  lucideTrash2, lucideCamera, lucidePen, lucideCheck, lucideMapPin, lucideWrench,
} from '@ng-icons/lucide';

import { InterventionService, InterventionResponse, InterventionItemResponse, PhotoResponse, SignatureRequest, InterventionItemRequest } from '../../services/intervention.service';
import { badgeVariant, statusLabel } from '../../utils/intervention-status';

import { ButtonComponent } from '../../components/ui/button/button.component';
import { CardComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, CardContentComponent } from '../../components/ui/card/card.component';
import { BadgeComponent } from '../../components/ui/badge/badge.component';
import { InputComponent } from '../../components/ui/input/input.component';
import { LabelComponent } from '../../components/ui/label/label.component';
import { SeparatorComponent } from '../../components/ui/separator/separator.component';
import { TableComponent, TableHeadComponent, TableBodyComponent, TableRowComponent, TableHeaderComponent, TableCellComponent } from '../../components/ui/table/table.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';
import { DialogComponent, DialogHeaderComponent, DialogFooterComponent, DialogTitleComponent, DialogDescriptionComponent } from '../../components/ui/dialog/dialog.component';

@Component({
  selector: 'app-intervention-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    NgIcon,
    ButtonComponent,
    CardComponent, CardHeaderComponent, CardTitleComponent, CardDescriptionComponent, CardContentComponent,
    BadgeComponent,
    InputComponent,
    LabelComponent,
    SeparatorComponent,
    TableComponent, TableHeadComponent, TableBodyComponent, TableRowComponent, TableHeaderComponent, TableCellComponent,
    SkeletonComponent,
    DialogComponent, DialogHeaderComponent, DialogFooterComponent, DialogTitleComponent, DialogDescriptionComponent,
  ],
  viewProviders: [provideIcons({
    lucideArrowLeft, lucidePencil, lucideDownload, lucideInfo, lucideUser,
    lucidePackage, lucideClock, lucideFileText, lucideImage, lucidePlus,
    lucideTrash2, lucideCamera, lucidePen, lucideCheck, lucideMapPin, lucideWrench,
  })],
  template: `
    <div class="p-6 space-y-6">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <h1 class="text-2xl font-bold tracking-tight">Détail intervention</h1>
        <div class="flex gap-2">
          <ui-button variant="outline" size="sm" (click)="goBack()">
            <ng-icon name="lucideArrowLeft" class="h-4 w-4" />
            Retour
          </ui-button>
          <ui-button variant="outline" size="sm" (click)="goEdit()">
            <ng-icon name="lucidePencil" class="h-4 w-4" />
            Modifier
          </ui-button>
          <ui-button variant="outline" size="sm" (click)="downloadPdf()">
            <ng-icon name="lucideDownload" class="h-4 w-4" />
            PDF
          </ui-button>
        </div>
      </div>

      @if (loading()) {
        <div class="space-y-4">
          @for (_ of [1,2,3,4]; track _) {
            <ui-card>
              <ui-card-content class="p-6 space-y-3">
                <ui-skeleton class="h-5 w-48" />
                <div class="grid grid-cols-2 gap-3">
                  <ui-skeleton class="h-4 w-32" />
                  <ui-skeleton class="h-4 w-32" />
                  <ui-skeleton class="h-4 w-32" />
                  <ui-skeleton class="h-4 w-32" />
                </div>
              </ui-card-content>
            </ui-card>
          }
        </div>
      } @else {
        @let iv = intervention();
        @if (iv && iv.id) {
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ui-card>
              <ui-card-header>
                <ui-card-title>
                  <ng-icon name="lucideInfo" class="h-5 w-5 inline mr-2" />
                  Informations générales
                </ui-card-title>
              </ui-card-header>
              <ui-card-content>
                <dl class="space-y-3">
                  <div class="flex justify-between">
                    <dt class="text-sm text-muted-foreground">Date</dt>
                    <dd class="text-sm font-medium">{{ iv.date | date:'dd/MM/yyyy' }}</dd>
                  </div>
                  <ui-separator />
                  <div class="flex justify-between items-center">
                    <dt class="text-sm text-muted-foreground">Statut</dt>
                    <dd><ui-badge [variant]="badgeVariant(iv.status)">{{ statusLabel(iv.status) }}</ui-badge></dd>
                  </div>
                  <ui-separator />
                  <div class="flex justify-between">
                    <dt class="text-sm text-muted-foreground">Type</dt>
                    <dd class="text-sm font-medium">{{ iv.type || '-' }}</dd>
                  </div>
                  <ui-separator />
                  <div class="flex justify-between">
                    <dt class="text-sm text-muted-foreground">Technicien</dt>
                    <dd class="text-sm font-medium">{{ iv.technicianName || iv.technicianId || '-' }}</dd>
                  </div>
                </dl>
              </ui-card-content>
            </ui-card>

            <ui-card>
              <ui-card-header>
                <ui-card-title>
                  <ng-icon name="lucideUser" class="h-5 w-5 inline mr-2" />
                  Client
                </ui-card-title>
              </ui-card-header>
              <ui-card-content>
                <dl class="space-y-3">
                  <div class="flex justify-between">
                    <dt class="text-sm text-muted-foreground">Raison sociale</dt>
                    <dd class="text-sm font-medium">{{ iv.clientName || '-' }}</dd>
                  </div>
                  <ui-separator />
                  <div class="flex justify-between">
                    <dt class="text-sm text-muted-foreground">Adresse</dt>
                    <dd class="text-sm font-medium text-right max-w-[200px]">{{ iv.clientAddress || '-' }}</dd>
                  </div>
                  <ui-separator />
                  <div class="flex justify-between">
                    <dt class="text-sm text-muted-foreground">Ville</dt>
                    <dd class="text-sm font-medium">{{ iv.clientCity || '-' }}</dd>
                  </div>
                  <ui-separator />
                  <div class="flex justify-between">
                    <dt class="text-sm text-muted-foreground">Code postal</dt>
                    <dd class="text-sm font-medium">{{ iv.clientPostalCode || '-' }}</dd>
                  </div>
                  <ui-separator />
                  <div class="flex justify-between">
                    <dt class="text-sm text-muted-foreground">Pays</dt>
                    <dd class="text-sm font-medium">{{ iv.clientCountry || '-' }}</dd>
                  </div>
                  @if (iv.clientActivityArea) {
                    <ui-separator />
                    <div class="flex justify-between">
                      <dt class="text-sm text-muted-foreground">Secteur</dt>
                      <dd class="text-sm font-medium">{{ iv.clientActivityArea }}</dd>
                    </div>
                  }
                </dl>
              </ui-card-content>
            </ui-card>
          </div>

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucidePackage" class="h-5 w-5 inline mr-2" />
                Équipement
              </ui-card-title>
            </ui-card-header>
            <ui-card-content>
              <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <div>
                  <p class="text-xs text-muted-foreground">Type</p>
                  <p class="text-sm font-medium">{{ iv.equipmentType || '-' }}</p>
                </div>
                <div>
                  <p class="text-xs text-muted-foreground">Marque</p>
                  <p class="text-sm font-medium">{{ iv.equipmentBrand || '-' }}</p>
                </div>
                <div>
                  <p class="text-xs text-muted-foreground">Modèle</p>
                  <p class="text-sm font-medium">{{ iv.equipmentModel || '-' }}</p>
                </div>
                <div>
                  <p class="text-xs text-muted-foreground">N° série</p>
                  <p class="text-sm font-medium">{{ iv.equipmentSerial || '-' }}</p>
                </div>
                <div>
                  <p class="text-xs text-muted-foreground">Localisation</p>
                  <p class="text-sm font-medium">{{ iv.equipmentLocation || '-' }}</p>
                </div>
              </div>
              @if (iv.gpsLatitude != null && iv.gpsLongitude != null) {
                <ui-separator class="my-3" />
                <div class="flex items-center gap-2 text-sm text-muted-foreground">
                  <ng-icon name="lucideMapPin" class="h-4 w-4" />
                  <span>{{ iv.gpsLatitude }}, {{ iv.gpsLongitude }}</span>
                </div>
              }
            </ui-card-content>
          </ui-card>

          @if (iv.departureTime || iv.arrivalTime || iv.interventionStartTime || iv.interventionEndTime || iv.returnTime) {
            <ui-card>
              <ui-card-header>
                <ui-card-title>
                  <ng-icon name="lucideClock" class="h-5 w-5 inline mr-2" />
                  Timeline
                </ui-card-title>
              </ui-card-header>
              <ui-card-content>
                <div class="relative pl-6 space-y-4">
                  @if (iv.departureTime) {
                    <div class="relative">
                      <div class="absolute -left-6 top-1 h-3 w-3 rounded-full border-2 border-primary bg-background"></div>
                      <p class="text-sm font-medium">Départ</p>
                      <p class="text-xs text-muted-foreground">{{ iv.departureTime }}</p>
                    </div>
                  }
                  @if (iv.arrivalTime) {
                    <div class="relative">
                      <div class="absolute -left-6 top-1 h-3 w-3 rounded-full border-2 border-primary bg-background"></div>
                      <p class="text-sm font-medium">Arrivée</p>
                      <p class="text-xs text-muted-foreground">{{ iv.arrivalTime }}</p>
                    </div>
                  }
                  @if (iv.interventionStartTime) {
                    <div class="relative">
                      <div class="absolute -left-6 top-1 h-3 w-3 rounded-full border-2 border-primary bg-background"></div>
                      <p class="text-sm font-medium">Début intervention</p>
                      <p class="text-xs text-muted-foreground">{{ iv.interventionStartTime }}</p>
                    </div>
                  }
                  @if (iv.interventionEndTime) {
                    <div class="relative">
                      <div class="absolute -left-6 top-1 h-3 w-3 rounded-full border-2 border-primary bg-background"></div>
                      <p class="text-sm font-medium">Fin intervention</p>
                      <p class="text-xs text-muted-foreground">{{ iv.interventionEndTime }}</p>
                    </div>
                  }
                  @if (iv.returnTime) {
                    <div class="relative">
                      <div class="absolute -left-6 top-1 h-3 w-3 rounded-full border-2 border-primary bg-background"></div>
                      <p class="text-sm font-medium">Retour</p>
                      <p class="text-xs text-muted-foreground">{{ iv.returnTime }}</p>
                    </div>
                  }
                  @if (iv.durationMinutes != null) {
                    <div class="relative">
                      <div class="absolute -left-6 top-1 h-3 w-3 rounded-full border-2 border-muted-foreground bg-background"></div>
                      <p class="text-sm font-medium">Durée totale</p>
                      <p class="text-xs text-muted-foreground">{{ iv.durationMinutes }} minutes</p>
                    </div>
                  }
                </div>
              </ui-card-content>
            </ui-card>
          }

          @if (iv.problemDesc || iv.diagnosis || iv.workDone) {
            <ui-card>
              <ui-card-header>
                <ui-card-title>
                  <ng-icon name="lucideWrench" class="h-5 w-5 inline mr-2" />
                  Description
                </ui-card-title>
              </ui-card-header>
              <ui-card-content class="space-y-4">
                @if (iv.problemDesc) {
                  <div>
                    <p class="text-xs text-muted-foreground mb-1">Problème constaté</p>
                    <p class="text-sm whitespace-pre-wrap">{{ iv.problemDesc }}</p>
                  </div>
                }
                @if (iv.diagnosis) {
                  <ui-separator />
                  <div>
                    <p class="text-xs text-muted-foreground mb-1">Diagnostic</p>
                    <p class="text-sm whitespace-pre-wrap">{{ iv.diagnosis }}</p>
                  </div>
                }
                @if (iv.workDone) {
                  <ui-separator />
                  <div>
                    <p class="text-xs text-muted-foreground mb-1">Travaux effectués</p>
                    <p class="text-sm whitespace-pre-wrap">{{ iv.workDone }}</p>
                  </div>
                }
              </ui-card-content>
            </ui-card>
          }

          @if (iv.openProjectTicketId) {
            <ui-card>
              <ui-card-header>
                <ui-card-title>
                  <ng-icon name="lucideFileText" class="h-5 w-5 inline mr-2" />
                  Ticket OpenProject
                </ui-card-title>
              </ui-card-header>
              <ui-card-content>
                <p class="text-sm font-medium">{{ iv.openProjectTicketId }}</p>
              </ui-card-content>
            </ui-card>
          }

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucidePackage" class="h-5 w-5 inline mr-2" />
                Pièces / Fournitures
              </ui-card-title>
              <ui-card-description>
                @if (items().length > 0) {
                  {{ items().length }} article(s)
                }
              </ui-card-description>
            </ui-card-header>
            <ui-card-content class="p-0">
              <ui-table>
                <ui-thead>
                  <ui-tr>
                    <ui-th>Désignation</ui-th>
                    <ui-th class="text-right">Qté</ui-th>
                    <ui-th class="text-right">Prix unit.</ui-th>
                    <ui-th class="text-right">TVA</ui-th>
                    <ui-th class="text-right">Total HT</ui-th>
                    <ui-th class="text-right">Total TTC</ui-th>
                    <ui-th class="w-16"></ui-th>
                  </ui-tr>
                </ui-thead>
                <ui-tbody>
                  @for (item of items(); track item.id) {
                    <ui-tr>
                      <ui-td class="font-medium">{{ item.designation }}</ui-td>
                      <ui-td class="text-right">{{ item.quantity }}</ui-td>
                      <ui-td class="text-right">{{ item.unitPrice | number:'1.2-2' }} €</ui-td>
                      <ui-td class="text-right">{{ item.vatRate }} %</ui-td>
                      <ui-td class="text-right">{{ item.totalHt | number:'1.2-2' }} €</ui-td>
                      <ui-td class="text-right">{{ item.totalTtc | number:'1.2-2' }} €</ui-td>
                      <ui-td class="text-right">
                        <ui-button variant="ghost" size="icon" (click)="openDeleteItemDialog(item)">
                          <ng-icon name="lucideTrash2" class="h-4 w-4 text-destructive" />
                        </ui-button>
                      </ui-td>
                    </ui-tr>
                  } @empty {
                    <ui-tr>
                      <ui-td colspan="7" class="text-center py-6 text-muted-foreground">
                        Aucune pièce ou fourniture
                      </ui-td>
                    </ui-tr>
                  }
                </ui-tbody>
              </ui-table>
              <div class="p-4 border-t">
                <ui-button variant="outline" size="sm" (click)="openAddItemDialog()">
                  <ng-icon name="lucidePlus" class="h-4 w-4" />
                  Ajouter un article
                </ui-button>
              </div>
            </ui-card-content>
          </ui-card>

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucideCamera" class="h-5 w-5 inline mr-2" />
                Photos
              </ui-card-title>
            </ui-card-header>
            <ui-card-content>
              <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
                @for (photo of photos(); track photo.id) {
                  <div class="relative group rounded-md border overflow-hidden">
                    <img
                      [src]="photo.filePath"
                      [alt]="photo.fileName"
                      class="w-full h-36 object-cover"
                      loading="lazy"
                    />
                    <div class="absolute top-2 left-2">
                      <span
                        class="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                        [ngClass]="photo.type === 'BEFORE' ? 'bg-blue-500' : 'bg-green-500'"
                      >{{ photo.type === 'BEFORE' ? 'Avant' : 'Après' }}</span>
                    </div>
                    <button
                      type="button"
                      class="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      (click)="openDeletePhotoDialog(photo)"
                    >
                      <ng-icon name="lucideTrash2" class="h-4 w-4 text-white" />
                    </button>
                  </div>
                } @empty {
                  <div class="col-span-full text-center py-8 text-muted-foreground">
                    <ng-icon name="lucideImage" class="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p class="text-sm">Aucune photo</p>
                  </div>
                }
              </div>

              <ui-separator class="mb-4" />

              <div>
                <p class="text-sm font-medium mb-2">Ajouter une photo</p>
                <div class="flex items-end gap-3">
                  <div>
                    <ui-label for="photoType">Type</ui-label>
                    <select
                      id="photoType"
                      [(ngModel)]="photoUploadType"
                      class="mt-1.5 flex h-10 w-40 rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      <option value="BEFORE">Avant</option>
                      <option value="AFTER">Après</option>
                    </select>
                  </div>
                  <div class="flex-1">
                    <ui-label for="photoFile">Fichier</ui-label>
                    <input
                      id="photoFile"
                      type="file"
                      accept="image/*"
                      (change)="onPhotoSelected($event)"
                      class="mt-1.5 block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                    />
                  </div>
                </div>
              </div>
            </ui-card-content>
          </ui-card>

          <ui-card>
            <ui-card-header>
              <ui-card-title>
                <ng-icon name="lucidePen" class="h-5 w-5 inline mr-2" />
                Signatures
              </ui-card-title>
            </ui-card-header>
            <ui-card-content>
              <div class="flex flex-wrap gap-3">
                <ui-button variant="outline" size="sm" (click)="openSignatureDialog('CLIENT')">
                  <ng-icon name="lucidePen" class="h-4 w-4" />
                  Signer client
                </ui-button>
                <ui-button variant="outline" size="sm" (click)="openSignatureDialog('TECHNICIAN')">
                  <ng-icon name="lucidePen" class="h-4 w-4" />
                  Signer technicien
                </ui-button>
                <ui-button variant="outline" size="sm" (click)="openSignatureDialog('MANAGER')">
                  <ng-icon name="lucidePen" class="h-4 w-4" />
                  Signer manager
                </ui-button>
              </div>
              @if (signatures().length > 0) {
                <div class="mt-4 space-y-2">
                  @for (sig of signatures(); track sig.id) {
                    <div class="flex items-center gap-2 text-sm">
                      <ng-icon name="lucideCheck" class="h-4 w-4 text-success" />
                      <span class="font-medium">{{ sig.signerName }}</span>
                      <span class="text-muted-foreground">({{ sig.signerRole }})</span>
                      <span class="text-xs text-muted-foreground">- {{ sig.signedAt | date:'dd/MM/yyyy HH:mm' }}</span>
                    </div>
                  }
                </div>
              }
            </ui-card-content>
          </ui-card>
        } @else {
          <div class="text-center py-16">
            <p class="text-muted-foreground">Intervention introuvable</p>
            <ui-button variant="outline" class="mt-4" (click)="goBack()">Retour à la liste</ui-button>
          </div>
        }
      }
    </div>

    <ui-dialog [open]="deleteItemDialogOpen()" (close)="deleteItemDialogOpen.set(false)">
      <ui-dialog-header>
        <ui-dialog-title>Supprimer l'article</ui-dialog-title>
        <ui-dialog-description>Êtes-vous sûr de vouloir supprimer cet article ? Cette action est irréversible.</ui-dialog-description>
      </ui-dialog-header>
      <ui-dialog-footer>
        <ui-button variant="outline" (click)="deleteItemDialogOpen.set(false)">Annuler</ui-button>
        <ui-button variant="destructive" (click)="confirmDeleteItem()">Supprimer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>

    <ui-dialog [open]="deletePhotoDialogOpen()" (close)="deletePhotoDialogOpen.set(false)">
      <ui-dialog-header>
        <ui-dialog-title>Supprimer la photo</ui-dialog-title>
        <ui-dialog-description>Êtes-vous sûr de vouloir supprimer cette photo ? Cette action est irréversible.</ui-dialog-description>
      </ui-dialog-header>
      <ui-dialog-footer>
        <ui-button variant="outline" (click)="deletePhotoDialogOpen.set(false)">Annuler</ui-button>
        <ui-button variant="destructive" (click)="confirmDeletePhoto()">Supprimer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>

    <ui-dialog [open]="addItemDialogOpen()" (close)="closeAddItemDialog()">
      <ui-dialog-header>
        <ui-dialog-title>Ajouter un article</ui-dialog-title>
        <ui-dialog-description>Saisissez les détails de la pièce ou fourniture</ui-dialog-description>
      </ui-dialog-header>
      <div class="space-y-4 py-2">
        <div>
          <ui-label for="itemDesignation">Désignation *</ui-label>
          <ui-input id="itemDesignation" [(ngModel)]="newItemDesignation" placeholder="Désignation de l'article" class="mt-1.5" />
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div>
            <ui-label for="itemQuantity">Quantité *</ui-label>
            <ui-input id="itemQuantity" type="number" [(ngModel)]="newItemQuantity" placeholder="1" class="mt-1.5" />
          </div>
          <div>
            <ui-label for="itemUnitPrice">Prix unit. *</ui-label>
            <ui-input id="itemUnitPrice" type="number" [(ngModel)]="newItemUnitPrice" placeholder="0.00" class="mt-1.5" />
          </div>
          <div>
            <ui-label for="itemVatRate">TVA % *</ui-label>
            <ui-input id="itemVatRate" type="number" [(ngModel)]="newItemVatRate" placeholder="20" class="mt-1.5" />
          </div>
        </div>
      </div>
      <ui-dialog-footer>
        <ui-button variant="outline" (click)="closeAddItemDialog()">Annuler</ui-button>
        <ui-button (click)="confirmAddItem()" [disabled]="!newItemDesignation || !newItemQuantity || !newItemUnitPrice">Ajouter</ui-button>
      </ui-dialog-footer>
    </ui-dialog>

    <ui-dialog [open]="signatureDialogOpen()" (close)="closeSignatureDialog()">
      <ui-dialog-header>
        <ui-dialog-title>Signature {{ signatureRoleLabel() }}</ui-dialog-title>
        <ui-dialog-description>Dessinez votre signature ci-dessous</ui-dialog-description>
      </ui-dialog-header>
      <div class="space-y-4 py-2">
        <div>
          <ui-label for="signerName">Nom du signataire *</ui-label>
          <ui-input id="signerName" [(ngModel)]="signerName" placeholder="Nom et prénom" class="mt-1.5" />
        </div>
        <div>
          <p class="text-xs text-muted-foreground mb-2">Zone de signature</p>
          <canvas
            #sigCanvas
            width="400"
            height="150"
            class="w-full border rounded-md touch-none cursor-crosshair"
            (mousedown)="startDrawing($event)"
            (mousemove)="draw($event)"
            (mouseup)="stopDrawing()"
            (mouseleave)="stopDrawing()"
            (touchstart)="startDrawing($event)"
            (touchmove)="draw($event)"
            (touchend)="stopDrawing()"
          ></canvas>
          <button type="button" class="text-xs text-muted-foreground mt-1 underline" (click)="clearSignature()">
            Effacer la signature
          </button>
        </div>
      </div>
      <ui-dialog-footer>
        <ui-button variant="outline" (click)="closeSignatureDialog()">Annuler</ui-button>
        <ui-button (click)="confirmSignature()" [disabled]="!signerName">Signer</ui-button>
      </ui-dialog-footer>
    </ui-dialog>
  `,
})
export class InterventionDetailComponent {
  private readonly interventionService = inject(InterventionService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  @ViewChild('sigCanvas', { static: false }) sigCanvasRef!: ElementRef<HTMLCanvasElement>;

  protected readonly badgeVariant = badgeVariant;
  protected readonly statusLabel = statusLabel;

  readonly intervention = signal<InterventionResponse | null>(null);
  readonly items = signal<InterventionItemResponse[]>([]);
  readonly photos = signal<PhotoResponse[]>([]);
  readonly signatures = signal<{ id: string; signerName: string; signerRole: string; signedAt: string }[]>([]);
  readonly loading = signal(true);

  readonly deleteItemDialogOpen = signal(false);
  readonly deletePhotoDialogOpen = signal(false);
  readonly addItemDialogOpen = signal(false);
  readonly signatureDialogOpen = signal(false);

  itemToDelete = signal<InterventionItemResponse | null>(null);
  photoToDelete = signal<PhotoResponse | null>(null);

  newItemDesignation = '';
  newItemQuantity = 1;
  newItemUnitPrice = 0;
  newItemVatRate = 20;

  photoUploadType: 'BEFORE' | 'AFTER' = 'BEFORE';
  selectedPhotoFile: File | null = null;

  signatureRole = signal<'CLIENT' | 'TECHNICIAN' | 'MANAGER'>('CLIENT');
  signerName = '';
  private signatureCtx: CanvasRenderingContext2D | null = null;
  private isDrawing = false;

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadIntervention(id);
    }
  }

  private loadIntervention(id: string): void {
    this.loading.set(true);
    this.interventionService.getById(id).subscribe(iv => {
      if (iv && iv.id) {
        this.intervention.set(iv);
        this.loadItems(iv.id);
        this.loadPhotos(iv.id);
      } else {
        this.intervention.set(null);
        this.loading.set(false);
      }
    });
  }

  private loadItems(interventionId: string): void {
    this.interventionService.getItems(interventionId).subscribe(items => {
      this.items.set(items);
      this.loading.set(false);
    });
  }

  private loadPhotos(interventionId: string): void {
    this.interventionService.getPhotos(interventionId).subscribe(photos => {
      this.photos.set(photos);
    });
  }

  goBack(): void {
    this.router.navigate(['/interventions']);
  }

  goEdit(): void {
    const iv = this.intervention();
    if (iv) {
      this.router.navigate(['/interventions', iv.id, 'edit']);
    }
  }

  downloadPdf(): void {
    const iv = this.intervention();
    if (!iv) return;
    this.interventionService.downloadPdf(iv.id).subscribe(blob => {
      if (blob.size > 0) {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `intervention-${iv.id}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      }
    });
  }

  openDeleteItemDialog(item: InterventionItemResponse): void {
    this.itemToDelete.set(item);
    this.deleteItemDialogOpen.set(true);
  }

  confirmDeleteItem(): void {
    const iv = this.intervention();
    const item = this.itemToDelete();
    if (!iv || !item) return;
    this.interventionService.deleteItem(iv.id, item.id).subscribe(() => {
      this.items.update(items => items.filter(i => i.id !== item.id));
      this.deleteItemDialogOpen.set(false);
      this.itemToDelete.set(null);
    });
  }

  openDeletePhotoDialog(photo: PhotoResponse): void {
    this.photoToDelete.set(photo);
    this.deletePhotoDialogOpen.set(true);
  }

  confirmDeletePhoto(): void {
    const iv = this.intervention();
    const photo = this.photoToDelete();
    if (!iv || !photo) return;
    this.interventionService.deletePhoto(iv.id, photo.id).subscribe(() => {
      this.photos.update(ps => ps.filter(p => p.id !== photo.id));
      this.deletePhotoDialogOpen.set(false);
      this.photoToDelete.set(null);
    });
  }

  openAddItemDialog(): void {
    this.newItemDesignation = '';
    this.newItemQuantity = 1;
    this.newItemUnitPrice = 0;
    this.newItemVatRate = 20;
    this.addItemDialogOpen.set(true);
  }

  closeAddItemDialog(): void {
    this.addItemDialogOpen.set(false);
  }

  confirmAddItem(): void {
    const iv = this.intervention();
    if (!iv || !this.newItemDesignation || !this.newItemQuantity || !this.newItemUnitPrice) return;
    const req: InterventionItemRequest = {
      designation: this.newItemDesignation,
      quantity: Number(this.newItemQuantity),
      unitPrice: Number(this.newItemUnitPrice),
      vatRate: Number(this.newItemVatRate),
    };
    this.interventionService.addItem(iv.id, req).subscribe(item => {
      if (item && item.id) {
        this.items.update(items => [...items, item]);
      }
      this.addItemDialogOpen.set(false);
    });
  }

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedPhotoFile = input.files[0];
      this.uploadPhoto();
    }
  }

  private uploadPhoto(): void {
    const iv = this.intervention();
    if (!iv || !this.selectedPhotoFile) return;
    this.interventionService.uploadPhoto(iv.id, this.selectedPhotoFile, this.photoUploadType).subscribe(photo => {
      if (photo && photo.id) {
        this.photos.update(ps => [...ps, photo]);
      }
      this.selectedPhotoFile = null;
    });
  }

  openSignatureDialog(role: 'CLIENT' | 'TECHNICIAN' | 'MANAGER'): void {
    this.signatureRole.set(role);
    this.signerName = '';
    this.signatureDialogOpen.set(true);
    setTimeout(() => this.initCanvas(), 0);
  }

  closeSignatureDialog(): void {
    this.signatureDialogOpen.set(false);
    this.signatureCtx = null;
  }

  private initCanvas(): void {
    const canvas = this.sigCanvasRef?.nativeElement;
    if (canvas) {
      this.signatureCtx = canvas.getContext('2d');
      this.clearSignature();
    }
  }

  startDrawing(event: MouseEvent | TouchEvent): void {
    if (!this.signatureCtx) return;
    this.isDrawing = true;
    const pos = this.getCanvasPos(event);
    this.signatureCtx.beginPath();
    this.signatureCtx.moveTo(pos.x, pos.y);
    this.signatureCtx.strokeStyle = '#000';
    this.signatureCtx.lineWidth = 2;
    this.signatureCtx.lineCap = 'round';
  }

  draw(event: MouseEvent | TouchEvent): void {
    if (!this.isDrawing || !this.signatureCtx) return;
    event.preventDefault();
    const pos = this.getCanvasPos(event);
    this.signatureCtx.lineTo(pos.x, pos.y);
    this.signatureCtx.stroke();
  }

  stopDrawing(): void {
    this.isDrawing = false;
  }

  private getCanvasPos(event: MouseEvent | TouchEvent): { x: number; y: number } {
    const canvas = this.signatureCtx?.canvas;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if (event instanceof MouseEvent) {
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    const touch = (event as TouchEvent).touches[0];
    if (touch) {
      return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
    }
    return { x: 0, y: 0 };
  }

  clearSignature(): void {
    if (!this.signatureCtx) return;
    const canvas = this.signatureCtx.canvas;
    this.signatureCtx.clearRect(0, 0, canvas.width, canvas.height);
    this.signatureCtx.fillStyle = '#fff';
    this.signatureCtx.fillRect(0, 0, canvas.width, canvas.height);
  }

  confirmSignature(): void {
    const iv = this.intervention();
    if (!iv || !this.signerName || !this.signatureCtx) return;
    const dataUrl = this.signatureCtx.canvas.toDataURL('image/png');
    const role = this.signatureRole();
    const req: SignatureRequest = { signerName: this.signerName, signerRole: role, dataUrl };

    let sign$;
    switch (role) {
      case 'CLIENT': sign$ = this.interventionService.signClient(iv.id, req); break;
      case 'TECHNICIAN': sign$ = this.interventionService.signTechnician(iv.id, req); break;
      case 'MANAGER': sign$ = this.interventionService.signManager(iv.id, req); break;
    }

    sign$.subscribe(sig => {
      if (sig && sig.id) {
        this.signatures.update(sigs => [...sigs, sig]);
      }
      this.closeSignatureDialog();
    });
  }

  protected signatureRoleLabel(): string {
    const labels: Record<string, string> = {
      CLIENT: 'client',
      TECHNICIAN: 'technicien',
      MANAGER: 'manager',
    };
    return labels[this.signatureRole()] || this.signatureRole();
  }
}
