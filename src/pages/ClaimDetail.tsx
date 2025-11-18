import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const STATUSES = ['Pending', 'Approved', 'Rejected'];
const TABS = ['Claim Details', 'Contact Details', 'Damage Details', 'Driver Details', 'Financials'];

const ClaimDetail = () => {
  const { id } = useParams();
  const [claim, setClaim] = useState<any>(null);
  const [activeTab, setActiveTab] = useState(TABS[0]);

  useEffect(() => {
    fetch(`http://localhost:5002/api/claims/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setClaim(data);
      })
      .catch((err) => console.error('Failed to fetch claim:', err));
  }, [id]);

  const updateClaimStatus = async (status: string) => {
    try {
      const res = await fetch(`http://localhost:5002/api/claims/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ claimStatus: status }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || 'Unknown error from server');
      }

      const updated = await res.json();
      setClaim(updated);
    } catch (err: any) {
      console.error('Failed to update claim status:', err.message || err);
      alert('Failed to update status.\n' + (err.message || 'Unknown error'));
    }
  };

  const renderField = (label: string, value: any) => (
    <div className="flex justify-between py-2 border-b">
      <span className="font-medium text-black">{label}</span>
      <span className="text-gray-700">{value !== undefined && value !== '' ? value : '—'}</span>
    </div>
  );

  return (
    <div className="flex font-lato">
      <Sidebar />
      <main className="flex-1 bg-[#F8FAFC] p-8">
        <h2 className="text-3xl font-bold text-black mb-6">Claim Detail</h2>

        {/* Claim Status Pipeline */}
        <div className="flex w-full rounded-xl overflow-hidden mb-8 shadow text-sm font-semibold text-center">
          {STATUSES.map((status) => (
            <div
              key={status}
              onClick={() => updateClaimStatus(status)}
              className={`flex-1 py-3 cursor-pointer transition-colors ${
                claim?.claimStatus === status
                  ? status === 'Approved'
                    ? 'bg-green-500 text-white'
                    : status === 'Rejected'
                    ? 'bg-red-500 text-white'
                    : 'bg-yellow-400 text-black'
                  : 'bg-gray-200 text-black hover:bg-gray-300'
              }`}
            >
              {status}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl font-semibold ${
                activeTab === tab ? 'bg-psgblue text-white' : 'bg-white text-black border'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white p-6 rounded-xl shadow">
          {!claim ? (
            <p className="text-gray-500">Loading...</p>
          ) : (
            <>
              {activeTab === 'Claim Details' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {renderField('Insurer', claim.insurer)}
                  {renderField('Insurer Claim Number', claim.insurerClaimNumber)}
                  {renderField('Date Reported', claim.dateReported?.substring(0, 10))}
                  {renderField('Reported By', claim.reportedBy)}
                  {renderField('Reporting Channel', claim.reportingChannel)}
                  {renderField('Date of Loss', claim.dateOfLoss?.substring(0, 10))}
                  {renderField('Reason for Late Notification', claim.lateReason)}
                  {renderField('Address', claim.address)}
                  {renderField('Class', claim.class)}
                  {renderField('Peril', claim.peril)}
                  {renderField('Cause', claim.cause)}
                  {renderField('Third Party Involved', claim.thirdParty)}
                  {renderField('Description of Loss', claim.lossDescription)}
                  {renderField('Reported to Police', claim.reportedToPolice)}
                  {renderField('Police Report Date', claim.policeReportDate?.substring(0, 10))}
                  {renderField('Police Station', claim.policeStation)}
                  {renderField('Case Number', claim.caseNumber)}
                  {renderField('Town', claim.town)}
                  {renderField('Claim Estimate', claim.claimEstimate ? `R${claim.claimEstimate}` : '—')}
                  {renderField('Recovery Status', claim.recoveryStatus)}
                  {renderField('Asset', claim.asset)}
                </div>
              )}

              {activeTab === 'Contact Details' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {renderField('Contact Person', claim.contactPerson)}
                  {renderField('Cell Number', claim.cellNumber)}
                  {renderField('Work Number', claim.workNumber)}
                  {renderField('Email', claim.email)}
                </div>
              )}

              {activeTab === 'Damage Details' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {renderField('Vehicle Drivable', claim.vehicleDrivable)}
                  {renderField('Quote Received', claim.quoteReceived)}
                  {renderField('Location of Vehicle', claim.vehicleLocation)}
                  {renderField('Photos Received', claim.photosReceived)}
                  {renderField('Repairer', claim.repairer)}
                  {renderField('Repairer Tel', claim.repairerTel)}
                  {renderField('Repairer Contact Person', claim.repairerContact)}
                  {renderField('Repairer Email', claim.repairerEmail)}
                  {renderField('Repairer Address', claim.repairerAddress)}
                  {renderField('Assessor Appointed', claim.assessorAppointed)}
                  {renderField('Assessor Cell', claim.assessorCell)}
                  {renderField('Assessor Email', claim.assessorEmail)}
                  {renderField('Appointment Date', claim.appointmentDate?.substring(0, 10))}
                  {renderField('Assessment Date', claim.assessmentDate?.substring(0, 10))}
                  {renderField('Report Received', claim.reportReceived)}
                  {renderField('Authorised', claim.authorised)}
                  {renderField('Authorised Amount', claim.authorisedAmount ? `R${claim.authorisedAmount}` : '—')}
                  {renderField('Authorisation to Repairer', claim.authorisationToRepairer)}
                  {renderField('ETOC', claim.etoc?.substring(0, 10))}
                  {renderField('Damage Notes', claim.notes)}
                </div>
              )}

              {activeTab === 'Driver Details' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {renderField('RSA Citizen', claim.isRSACitizen ? 'Yes' : 'No')}
                  {renderField('Driver Full Name', claim.driverFullName || claim.foreignDriverFullName)}
                  {renderField('Driver Surname', claim.driverSurname || claim.foreignDriverSurname)}
                  {renderField('Driver Age', claim.driverAge || claim.foreignDriverAge)}
                  {renderField('ID Number', claim.idNumber)}
                  {renderField('Passport Number', claim.passportNumber)}
                  {renderField('Zim DDC', claim.zimDDC)}
                  {renderField('Copy of ID', claim.copyOfID)}
                  {renderField('Alcohol Tested', claim.testedAlcohol || claim.foreignTestedAlcohol)}
                </div>
              )}

              {activeTab === 'Financials' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {renderField('Repairs Description', claim.repairsDescription)}
                  {renderField('Estimate', claim.estimate ? `R${claim.estimate}` : '—')}
                  {renderField('Excess', claim.excess ? `R${claim.excess}` : '—')}
                  {renderField('Additional Excess', claim.additionalExcess ? `R${claim.additionalExcess}` : '—')}
                  {renderField('Amount Settled', claim.amountSettled ? `R${claim.amountSettled}` : '—')}
                  {renderField('Amount Recovered', claim.amountRecovered ? `R${claim.amountRecovered}` : '—')}
                  {renderField('Total Paid', claim.totalPaid ? `R${claim.totalPaid}` : '—')}
                  {renderField('Repairer Invoice', claim.repairerInvoice ? 'Uploaded' : 'Not Uploaded')}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default ClaimDetail;
