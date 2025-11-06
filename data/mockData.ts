import { Dossier } from '../types';

const emptyDetailAdministratif = {
    nom: '', numFacture: '', date: '', numCC: '', montant: 0, montantTaxable: 0, montantTVA: 0
};

const baseDossier: Dossier = {
  id: 'dossier_1672532400000',
  numeroDossier: 'DOS-2024-001',
  origine: 'Chine',
  numFRI: 'FRI-123',
  numBSC: 'BSC-456',
  montantBSC: 1500,
  numBL: 'BL-MAEU-123456',
  type: 'Import',
  qte: 100,
  nbreTEU: 2,
  vendeur: 'Alibaba',
  items: [{ id: '1', quantite: 100, designation: 'Électroniques', fob: 50000 }],
  prixReviens: [{ id: '1', designation: 'Électroniques', quantite: 100, fob: 50000, cfa: 30000000, percentage: 10, prixRevient: 330000 }],
  nomTransit: 'Transit Express',
  numFactureTransit: 'TE-2024-1',
  dateFactureTransit: '2024-01-15',
  montantTransit: 5000,
  droitDouane: 2500,
  droitDTaxe: 500,
  montantTVADouane: 1800,
  montantTSDouane: 300,
  fraisPhyto: 0,
  fraisDepotage: 1200,
  numCCTransit: 'CC-TE-1',
  numDosTran: 'DT-TE-1',
  numDeclarant: 'DEC-007',
  dateDeclarant: '2024-01-20',
  montantTVAFactTrans: 900,
  montantTVAInterv: 200,
  aconnier: { ...emptyDetailAdministratif, nom: 'Port Dakar', montant: 800 },
  fret: { ...emptyDetailAdministratif, nom: 'Maersk', montant: 3500 },
  transport: { ...emptyDetailAdministratif, nom: 'Camion Pro', montant: 600 },
  change: { ...emptyDetailAdministratif, nom: 'CBAO', montant: 100 },
  surestaire: { ...emptyDetailAdministratif },
  magasinage: { ...emptyDetailAdministratif, nom: 'Entrepôt Central', montant: 400 },
  reglements: [{id: '1', date: '2024-01-10', reference: 'PAY-001', modePaiement: 'Virement', banque: 'CBAO', montantDevise: 50000, devise: 'USD', coursDevise: 600, montantCFA: 30000000, montantTPS: 0, fraisBancaires: 50}],
  teus: [{ id: '1', numero: 'MSCU1234567' }, { id: '2', numero: 'CMAU7654321' }],
};

export const mockDossiers: Dossier[] = [baseDossier];

const origines = ['Chine', 'Europe', 'USA', 'Turquie', 'Brésil', 'Inde'];
const vendeurs = ['Alibaba', 'Amazon', 'Global Sources', 'Local Supplier', 'TradeKey', 'Made-in-China'];
const types = ['Import', 'Export'];

for (let i = 2; i <= 30; i++) {
    const newDossier: Dossier = {
        ...baseDossier,
        id: `dossier_${Date.now()}_${i}`,
        numeroDossier: `DOS-2024-${String(i).padStart(3, '0')}`,
        origine: origines[(i - 1) % origines.length],
        montantBSC: Math.floor(Math.random() * 5000) + 1000,
        numBL: `BL-CMA-${String(i * 11).padStart(6, '0')}`,
        type: types[(i - 1) % types.length],
        vendeur: vendeurs[(i - 1) % vendeurs.length],
        items: [{ id: `${i}`, quantite: Math.floor(Math.random() * 200) + 50, designation: `Produit ${i}`, fob: Math.floor(Math.random() * 100000) + 10000 }],
        reglements: [{id: `${i}`, date: `2024-01-${String(i).padStart(2, '0')}`, reference: `PAY-${String(i).padStart(3, '0')}`, modePaiement: 'Virement', banque: 'CBAO', montantDevise: Math.floor(Math.random() * 100000), devise: 'USD', coursDevise: 600, montantCFA: 0, montantTPS: 0, fraisBancaires: Math.floor(Math.random() * 100)}],
        teus: [{ id: `${i}-1`, numero: `TEU-${i}A` }, { id: `${i}-2`, numero: `TEU-${i}B` }],
    };
    mockDossiers.push(newDossier);
}