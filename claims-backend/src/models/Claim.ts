import mongoose from 'mongoose';

const claimSchema = new mongoose.Schema({
  // CLAIM DETAILS
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },

  claimNumber: String,
  insurer: String,
  insurerClaimNumber: String,
  dateReported: Date,
  reportedBy: String,
  reportingChannel: String,
  dateOfLoss: Date,
  reasonForLateNotification: String,
  address: String,
  class: String,
  peril: String,
  cause: String,
  thirdPartyInvolved: String,
  descriptionOfLoss: String,
  reportedToPolice: String,
  dateReportedToPolice: Date,
  policeStation: String,
  caseNumber: String,
  town: String,
  claimEstimate: Number,
  claimStatus: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending',
  },
    recoveryStatus: String,
  asset: String,

  // CONTACT DETAILS
  contactPerson: String,
  cellNumber: String,
  workNumber: String,
  email: String,

  // DAMAGE DETAILS
  vehicleDrivable: String,
  quoteReceived: String,
  locationOfVehicle: String,
  photosReceived: String,
  repairer: String,
  repairerTel: String,
  repairerContactPerson: String,
  repairerEmail: String,
  repairerAddress: String,
  assessorAppointed: String,
  assessorCell: String,
  assessorEmail: String,
  appointmentDate: Date,
  assessmentDate: Date,
  reportReceived: String,
  authorised: String,
  authorisedAmount: Number,
  authorisationToRepairer: String,
  etoc: Date,
  damageNotes: String,

  // DRIVER DETAILS (RSA)
  isRSACitizen: Boolean,
  driverFullName: String,
  driverSurname: String,
  driverID: String,
  driverAge: Number,
  licenseAttached: String,
  licenseIssueDate: Date,
  licenseCode: String,
  prdpExpiryDate: Date,
  prdpExpiryCountdown: String,
  licenseValid: String,

  // DRIVER DETAILS (FOREIGN)
  passportNumber: String,
  zimDDC: String,
  idCopyReceived: String,
  alcoholTested: String,

  // REPAIRS & FINANCIALS
  repairsDescription: String,
  repairEstimate: Number,
  excess: Number,
  additionalExcess: Number,
  settledAmount: Number,
  invoiceUploaded: Boolean,

}, {
  timestamps: true,
});

const Claim = mongoose.model('Claim', claimSchema);
export default Claim;
