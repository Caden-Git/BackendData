import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import axios from 'axios';

interface Props {
  onClose: () => void;
}

const RegisterClaimOverlay: React.FC<Props> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [isRSACitizen, setIsRSACitizen] = useState(true);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [clients, setClients] = useState<any[]>([]);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await axios.get('http://localhost:5173/api/clients');
        setClients(res.data);
      } catch (err) {
        console.error('Failed to fetch clients', err);
      }
    };
  
    fetchClients();
  }, []);
  

  const handleNext = () => setStep((prev) => prev + 1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const claimPayload = {
        ...formData,
        claimStatus: 'Pending', // force status to be Pending
      };
  
      await axios.post('http://localhost:5173/api/claims', claimPayload);
      alert('Claim submitted successfully!');
      onClose();
    } catch (error) {
      console.error('Error submitting claim:', error);
      alert('Failed to submit claim');
    }
  };
  

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl p-6 relative font-lato max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black">
          <FaTimes size={20} />
        </button>

         {/* STEP 1: CLAIM DETAILS */}
         {step === 1 && (
  <div>
    <h3 className="text-2xl font-bold text-black mb-6">Claim Details</h3>

    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
        <div>
  <label className="block font-medium text-black">Link to Client</label>
  <select
    name="clientId"
    value={formData.clientId || ''}
    onChange={handleChange}
    className="w-full px-4 py-2 border rounded-lg text-black mb-4"
  >
    <option value="">Select a client</option>
    {clients.map(client => (
      <option key={client._id} value={client._id}>
        {client.companyName}
      </option>
    ))}
  </select>
</div>

          <label className="block font-medium text-black">PSG Claim Number</label>
          <input
            type="text"
            value="HCV-20230001"
            readOnly
            className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Insurer</label>
          <select
            name="insurer"
            value={formData.insurer || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Formula</option>
            <option>Bryte</option>
            <option>Discovery</option>
            <option>Hollard</option>
            <option>Santam</option>
            <option>ONE</option>
            <option>Merxs</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Insurer Claim Number</label>
          <input
            type="text"
            name="insurerClaimNumber"
            value={formData.insurerClaimNumber || ''}
            onChange={handleChange}
            maxLength={225}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Date Reported</label>
          <input
            type="date"
            name="dateReported"
            value={formData.dateReported || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Reported By</label>
          <input
            type="text"
            name="reportedBy"
            value={formData.reportedBy || ''}
            onChange={handleChange}
            maxLength={225}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Reporting Channel</label>
          <select
            name="reportingChannel"
            value={formData.reportingChannel || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Internet</option>
            <option>Broker</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Date of Loss</label>
          <input
            type="datetime-local"
            name="dateOfLoss"
            value={formData.dateOfLoss || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Reason for Late Notification</label>
          <textarea
            name="lateReason"
            value={formData.lateReason || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black h-24"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Class</label>
          <select
            name="class"
            value={formData.class || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Fire</option>
            <option>Theft</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Peril</label>
          <select
            name="peril"
            value={formData.peril || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Collision</option>
            <option>Fire</option>
            <option>Flood</option>
            <option>Hijacking</option>
            <option>Theft</option>
          </select>
        </div>
        <div>
          <label className="block font-medium text-black">Cause</label>
          <textarea
            name="cause"
            value={formData.cause || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black h-24"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Third Party Involved</label>
          <select
            name="thirdParty"
            value={formData.thirdParty || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div>
          <label className="block font-medium text-black">Description of Loss</label>
          <textarea
            name="lossDescription"
            value={formData.lossDescription || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black h-24"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Reported to Police Station?</label>
          <select
            name="reportedToPolice"
            value={formData.reportedToPolice || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div>
          <label className="block font-medium text-black">Date Reported to Police</label>
          <input
            type="date"
            name="policeReportDate"
            value={formData.policeReportDate || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Police Station</label>
          <input
            type="text"
            name="policeStation"
            value={formData.policeStation || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Case Number</label>
          <input
            type="text"
            name="caseNumber"
            value={formData.caseNumber || ''}
            onChange={handleChange}
            maxLength={255}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Town</label>
          <input
            type="text"
            name="town"
            value={formData.town || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Claim Estimate</label>
          <input
            type="number"
            step="0.01"
            name="claimEstimate"
            value={formData.claimEstimate || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div>
          <label className="block font-medium text-black">Recovery Status</label>
          <select
            name="recoveryStatus"
            value={formData.recoveryStatus || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">T/P</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block font-medium text-black">Asset (Lookup)</label>
        <input
          type="text"
          name="asset"
          value={formData.asset || ''}
          onChange={handleChange}
          placeholder="Search asset"
          className="w-full px-4 py-2 border rounded-lg text-black"
        />
      </div>
    </div>

    <button
      onClick={handleNext}
      className="mt-6 bg-psgblue text-white px-6 py-2 rounded-xl font-bold shadow"
    >
      Next
    </button>
  </div>
)}


{step === 2 && (
  <div>
    <h3 className="text-2xl font-bold text-black mb-6">Contact Details</h3>

    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Contact Person</label>
          <input
            type="text"
            name="contactPerson"
            value={formData.contactPerson || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Cell Number</label>
          <input
            type="tel"
            name="cellNumber"
            value={formData.cellNumber || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Work Number</label>
          <input
            type="tel"
            name="workNumber"
            value={formData.workNumber || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>
    </div>

    <button
      onClick={handleNext}
      className="mt-6 bg-psgblue text-white px-6 py-2 rounded-xl font-bold shadow"
    >
      Next
    </button>
  </div>
)}

{step === 3 && (
  <div>
    <h3 className="text-2xl font-bold text-black mb-6">Damage Details</h3>

    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Vehicle Drivable</label>
          <select
            name="vehicleDrivable"
            value={formData.vehicleDrivable || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div>
          <label className="block font-medium text-black">Quote Received</label>
          <select
            name="quoteReceived"
            value={formData.quoteReceived || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No (Send email alert)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block font-medium text-black">Location of Vehicle</label>
        <input
          type="text"
          name="vehicleLocation"
          value={formData.vehicleLocation || ''}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg text-black"
        />
      </div>

      <div>
        <label className="block font-medium text-black">Photos Received</label>
        <select
          name="photosReceived"
          value={formData.photosReceived || ''}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg text-black"
        >
          <option value="">Select</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Repairer</label>
          <input
            type="text"
            name="repairer"
            value={formData.repairer || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Repairer Tel</label>
          <input
            type="tel"
            name="repairerTel"
            value={formData.repairerTel || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Repairer Contact Person</label>
          <input
            type="text"
            name="repairerContact"
            value={formData.repairerContact || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Repairer Email</label>
          <input
            type="email"
            name="repairerEmail"
            value={formData.repairerEmail || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div>
        <label className="block font-medium text-black">Repairer Address</label>
        <input
          type="text"
          name="repairerAddress"
          value={formData.repairerAddress || ''}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg text-black"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Assessor Appointed</label>
          <input
            type="text"
            name="assessorAppointed"
            value={formData.assessorAppointed || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Assessor Cell</label>
          <input
            type="tel"
            name="assessorCell"
            value={formData.assessorCell || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Assessor Email</label>
          <input
            type="email"
            name="assessorEmail"
            value={formData.assessorEmail || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Appointment Date</label>
          <input
            type="date"
            name="appointmentDate"
            value={formData.appointmentDate || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Assessment Date</label>
          <input
            type="date"
            name="assessmentDate"
            value={formData.assessmentDate || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Report Received</label>
          <select
            name="reportReceived"
            value={formData.reportReceived || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Authorised</label>
          <select
            name="authorised"
            value={formData.authorised || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No (Reason - Notify Broker)</option>
          </select>
        </div>
        <div>
          <label className="block font-medium text-black">Authorised Amount</label>
          <input
            type="number"
            step="0.01"
            name="authorisedAmount"
            value={formData.authorisedAmount || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Authorisation to Repairer</label>
          <select
            name="authorisationToRepairer"
            value={formData.authorisationToRepairer || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div>
          <label className="block font-medium text-black">ETOC</label>
          <input
            type="date"
            name="etoc"
            value={formData.etoc || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div>
        <label className="block font-medium text-black">Notes</label>
        <textarea
          name="notes"
          value={formData.notes || ''}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg text-black h-24"
        />
      </div>
    </div>

    <button
      onClick={handleNext}
      className="mt-6 bg-psgblue text-white px-6 py-2 rounded-xl font-bold shadow"
    >
      Next
    </button>
  </div>
)}

{step === 4 && (
  <div>
    <h3 className="text-2xl font-bold text-black mb-6">Driver Details</h3>

    {/* Progress bar */}
    <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
      <div className="bg-psgblue h-2 rounded-full" style={{ width: '75%' }}></div>
    </div>

    {/* Toggle: RSA Citizen or Foreigner */}
    <div className="mb-6">
      <label className="block font-medium text-black mb-2">Is the driver an RSA citizen?</label>
      <select
        className="w-full px-4 py-2 border rounded-lg text-black"
        value={isRSACitizen ? 'yes' : 'no'}
        onChange={(e) => setIsRSACitizen(e.target.value === 'yes')}
      >
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>
    </div>

    {/* RSA CITIZEN FIELDS */}
    {isRSACitizen && (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium text-black">Driver Full Name</label>
            <input
              type="text"
              name="driverFullName"
              value={formData.driverFullName || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-black"
            />
          </div>
          <div>
            <label className="block font-medium text-black">Driver Surname</label>
            <input
              type="text"
              name="driverSurname"
              value={formData.driverSurname || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-black"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium text-black">ID Number</label>
            <input
              type="text"
              name="idNumber"
              value={formData.idNumber || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-black"
            />
          </div>
          <div>
            <label className="block font-medium text-black">Driver Age</label>
            <input
              type="number"
              name="driverAge"
              value={formData.driverAge || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-black"
            />
          </div>
        </div>

        <div>
          <label className="block font-medium text-black">Tested for Alcohol?</label>
          <select
            name="testedAlcohol"
            value={formData.testedAlcohol || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>No</option>
            <option>Yes (Request results)</option>
          </select>
        </div>
      </div>
    )}

    {/* FOREIGN DRIVER FIELDS */}
    {!isRSACitizen && (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium text-black">Driver Full Name</label>
            <input
              type="text"
              name="foreignDriverFullName"
              value={formData.foreignDriverFullName || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-black"
            />
          </div>
          <div>
            <label className="block font-medium text-black">Driver Surname</label>
            <input
              type="text"
              name="foreignDriverSurname"
              value={formData.foreignDriverSurname || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-black"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium text-black">Passport Number</label>
            <input
              type="text"
              name="passportNumber"
              value={formData.passportNumber || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-black"
            />
          </div>
          <div>
            <label className="block font-medium text-black">Driver Age</label>
            <input
              type="number"
              name="foreignDriverAge"
              value={formData.foreignDriverAge || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-black"
            />
          </div>
        </div>

        <div>
          <label className="block font-medium text-black">Zim DDC?</label>
          <select
            name="zimDDC"
            value={formData.zimDDC || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No (Request from client)</option>
          </select>
        </div>

        <div>
          <label className="block font-medium text-black">Copy of ID?</label>
          <select
            name="copyOfID"
            value={formData.copyOfID || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>Yes</option>
            <option>No (Request from client)</option>
          </select>
        </div>

        <div>
          <label className="block font-medium text-black">Tested for Alcohol?</label>
          <select
            name="foreignTestedAlcohol"
            value={formData.foreignTestedAlcohol || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-black"
          >
            <option value="">Select</option>
            <option>No</option>
            <option>Yes (Request results)</option>
          </select>
        </div>
      </div>
    )}

    <button
      onClick={handleNext}
      className="mt-6 bg-psgblue text-white px-6 py-2 rounded-xl font-bold shadow"
    >
      Next
    </button>
  </div>
)}


{step === 5 && (
  <div>
    <h3 className="text-2xl font-bold text-black mb-6">Repairs & Financials</h3>
    <div className="space-y-4">
      <div>
        <label className="block font-medium text-black">Repairs Description</label>
        <textarea
          name="repairsDescription"
          onChange={handleChange}
          value={formData.repairsDescription || ''}
          className="w-full px-4 py-2 border rounded-lg text-black h-24"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Estimate</label>
          <input
            type="number"
            step="0.01"
            name="estimate"
            onChange={handleChange}
            value={formData.estimate || ''}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Excess</label>
          <input
            type="number"
            step="0.01"
            name="excess"
            onChange={handleChange}
            value={formData.excess || ''}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Additional Excess</label>
          <input
            type="number"
            step="0.01"
            name="additionalExcess"
            onChange={handleChange}
            value={formData.additionalExcess || ''}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Amount Settled to Repairer</label>
          <input
            type="number"
            step="0.01"
            name="amountSettled"
            onChange={handleChange}
            value={formData.amountSettled || ''}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-medium text-black">Amount Recovered</label>
          <input
            type="number"
            step="0.01"
            name="amountRecovered"
            onChange={handleChange}
            value={formData.amountRecovered || ''}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
        <div>
          <label className="block font-medium text-black">Total Paid</label>
          <input
            type="number"
            step="0.01"
            name="totalPaid"
            onChange={handleChange}
            value={formData.totalPaid || ''}
            className="w-full px-4 py-2 border rounded-lg text-black"
          />
        </div>
      </div>

      <div>
        <label className="block font-medium text-black">Repairer Invoice (Upload)</label>
        <input
          type="file"
          name="repairerInvoice"
          className="w-full px-4 py-2 border rounded-lg text-black bg-white"
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              repairerInvoice: e.target.files?.[0] || null,
            }))
          }
        />
        <p className="text-sm text-gray-500 mt-1">
          If not uploaded, please request invoice from repairer (email alert)
        </p>
      </div>
    </div>

    <button
      onClick={handleSubmit}
      className="mt-6 bg-green-600 text-white px-6 py-2 rounded-xl font-bold shadow"
    >
      Submit Claim
    </button>
  </div>
)}

      </div>
    </div>
  );
};

export default RegisterClaimOverlay;
