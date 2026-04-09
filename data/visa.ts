import usa from '../assets/visa/usa.png'
import uk from '../assets/visa/uk.jpg'
import schengen from '../assets/visa/schengen.jpg'
import canada from '../assets/visa/canada.jpg'
import russia from '../assets/visa/russia.jpg'
import australia from '../assets/visa/australia.jpg'
import japan from '../assets/visa/japan.jpg'
import hongKong from '../assets/visa/hong-kong.jpg'
import { StaticImageData } from 'next/image'

export type visaTypes = {
  pathFor: string
  title: string
  subTitle: string
  image: string | StaticImageData
  feature: string[]
  description: string[]
  visaRequirements: string
}

export const visa: visaTypes[] = [
  {
    pathFor: '/visa/usa',
    title: 'USA Specialized Visa Processing',
    subTitle: 'We provide specialized visa processing service for USA',
    image: usa,
    feature: [
      'Business and conference visa',
      'Visit relatives and friends visa',
      'Tourist visa',
      'Official visit visa',
      'Airport transit visa',
      'Medical visa',
      'Seaman transit Visa',
    ],
    description: [
      `We provide one of the very best USA visa processing services in Bangladesh. Not only tourist visas but also we provide the best business visa processing service for USA from Bangladesh. We also provide the best USA Domestic employee visa from Bangladesh. With a combined experience of 18+ years in the field, we provide the best USA Journalist and media visa service in Bangladesh.`,
      `<strong>Our service includes:</strong> Profile assessment – Consulting – Full application – 1 Appointment fix – Briefing session. <br/>
      <strong>Service excludes: </strong> Notary, translation, transport, embassy fee & any other costs except what is included above.<br/>
   <strong>Time: </strong> Agency processing time minimum 10 working days. Embassy visa issuance time after interview minimum 3 working days.`,
      `<strong>We have been providing visa services for:</strong> Doctors – Professors – Engineers – Defence personnel – Law enforcement officials – Media personalities – Celebrities – Ship crew members – Garment industry personnel – Businessmen – VIP/CIP – Foreign Expats – Bankers – UN Officials – NGO Staff – Public & Private service holders – Local & International corporations.`,
    ],
    visaRequirements:
      "<p className='my-3 text-prime font-bold'><em>GenZ Travels! Facilitates you with United States visa from Bangladesh.</em></p>\r\n\r\n<p><strong>Tourist Visa for the USA- Information</strong></p>\r\n\r\n<p><strong>Submission Place</strong>:&nbsp;Madani Avenue, Baridhara, Dhaka - 1212.<br />\r\n<strong>Passport Pick-Up Point</strong>:&nbsp;VFS Global, 4th Floor, Delta Life Tower, Plot 37, Road 90, North Avenue, Gulshan 2, Dhaka - 1212.</p><br/><p><strong>Basic Document/information for online submission</strong><strong>:-</strong></p>\r\n\r\n<p className='mt-1'>\r\n1. All passports<br />\r\n2. Visiting Card.<br />\r\n3. Recent Two (02) Copy Photo. (2 inch&nbsp; X 2 inch, White background)<br />\r\n4. National Identity Card Copy.<br />\r\n5. Parents &amp; Spouse Information. ( Name, Date of Birth &amp; Birth Place)<br />\r\n6. Names, addresses and phone numbers of present Employer or school<strong> </strong><br />\r\n7. Monthly salary in local currency &amp; designation (If employed)<br />\r\n8. Provide your previous &nbsp;employment information, if &nbsp;applicable, Employer name, address, Telephone number, Job Title, Supervisor&rsquo;s Name, Dates of Employment (From-to)<br />\r\n9. List all educational Institutions you attend (If applicable)Give the name of Institution, address, course of study, and Dates of attendance (From-To)<br />\r\n10. Are any of the following people in the U.S(Father, mother, son, daughter, husband, wife, brother,sister, Fiance )if yes gives the name .relation, and status(LPR, U.S citizen, studying, Working, etc)<br />\r\n11. Previous visited countries&#39; name</p>\r\n\r\n\r\n <br/><p><strong>Documents need to carry at the time of the Interview:</strong></p>\r\n\r\n <br/><p><strong>For Business Person</strong><strong>:- </strong></p>\r\n\r\n<p>1. Personal Bank Statement / Company Bank Statement&nbsp;of Last Six (06) Months.<br />\r\n2. Renewal Trade License.<br />\r\n3. Memorandum for Limited Company.<br />\r\n4. Import/Export Certificate</p>\r\n\r\n <br/><p><strong>For Job Holder</strong><strong>:-</strong></p>\r\n\r\n<p>1. Personal Bank Statement&nbsp;<br />\r\n2. No Objection Certificate ( NOC )<br />\r\n3. G.O (Government Order) for Official Passport<br />\r\n4. BMDC Certificate for Doctor&nbsp;<br />\r\n5. BAR Council Certificate for Advocate<br />\r\n6. Retirement Documents for Retired Person</p>\r\n\r\n<br/><p><strong>For Student</strong><strong>:-</strong></p>\r\n\r\n<p>1. Student ID card Photo Copy.<br />\r\n2. Birth Certificate ( Only for Child &amp; infant). </p>\r\n\r\n <br/><p><strong>Other supporting documents</strong> &nbsp;(<strong>a</strong>) Marriage certificate &nbsp;(<strong>b</strong>) Document of properties (c<strong>&nbsp;)&nbsp;</strong>Bluebook photocopy of the car if any (d<strong>)</strong> Document of other income if any (<strong>e</strong>) All documents of financial solvency like FDR/ Share business/ other savings/Security Deposit /Cash investment (f) TIN certificate &amp; Tax return copy</p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><strong>NB. Please Note all of the expenditure for visa processing purposes is strictly nonrefundable. Visa information &amp; different charges can be changed at any time without prior notice. We provide only assistance and not any guarantee of getting visas. Please check the updated visa information when you apply. This information sheet is prepared by us which are little bit more details than the embassy requirements. Please note you need to carry all necessary and relevant documents during the interview in the embassy.</strong></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><strong>Embassy Visa fee BDT 22,250/-<br />\r\n<br />\r\n***&nbsp;GenZ Travels Visa Processing&nbsp;fee: BDT 4,000/- for a single person***</strong></p>\r\n\r\n<p><strong>For any specific query, please call +8801898777394<br />\r\nE-mail us:&nbsp;info@genztravels.net</strong></p>\r\n",
  },
  {
    pathFor: '/visa/uk',
    title: 'UK Specialized Visa Processing',
    subTitle: 'Get expert assistance for UK visa applications',
    image: uk,
    feature: [
      'Business / Tourist',
      'Exchange Visitor visa',
      'Domestic employee visa',
      'Journalist and media visa',
    ],
    description: [
      `We provide one of the very best UK visa processing services in Bangladesh. Not only tourist visas but also we provide the best business visa processing service for UK from Bangladesh. We also provide the best UK Domestic employee visa from Bangladesh. With a combined experience of 18+ years in the field, we provide the best UK Journalist and media visa service in Bangladesh.`,
      `<strong>Our service includes:</strong> Profile assessment – Consulting – Full application – 1 Appointment fix – Briefing session. <br/>
        <strong>Service excludes: </strong> Notary, translation, transport, embassy fee & any other costs except what is included above.<br/>
        <strong>Time: </strong> Agency processing time minimum 10 working days. Embassy visa issuance time after interview minimum 3 working days.`,
      `<strong>We have been providing visa services for:</strong> Doctors – Professors – Engineers – Defence personnel – Law enforcement officials – Media personalities – Celebrities – Ship crew members – Garment industry personnel – Businessmen – VIP/CIP – Foreign Expats – Bankers – UN Officials – NGO Staff – Public & Private service holders – Local & International corporations.`,
    ],
    visaRequirements:
      '<p className=\'my-3 text-prime font-bold\'><em>GenZ Travels! Facilitates you with a United Kingdom visa from Bangladesh.</em></p>\r\n\r\n<p><a name="_GoBack"></a><strong>Tourist Visa for the UK- Information</strong></p>\r\n\r\n<br/><p><strong>Basic Document</strong><strong>:-</strong></p>\r\n\r\n<p>Seven&nbsp;(07) months valid passport with an old passport if have.<br />\r\nVisiting card.<br />\r\nBank statement for last 06 months<br />\r\nBank solvency certificate<br />\r\nNational Identity Card copy</p>\r\n\r\n <br/><p><strong>For Business Person</strong><strong>:-&nbsp;</strong></p>\r\n\r\n<p>Renewal trade license&nbsp;copy with notary public ( English Translated )<br />\r\nMemorandum for limited company / Form XII<br />\r\nThe blank page of the office pad.<br />\r\nImport/Export Certificate</p>\r\n\r\n <br/><p><strong>For Job Holder</strong><strong>:-</strong></p>\r\n\r\n<p>No objection certificate (NOC)<br />\r\nSalary certificate<br />\r\nEmployee ID card copy<br />\r\nProvident fund certificate<br />\r\nBMDC certificate for Doctor&nbsp;<br />\r\nBAR council certificate for Advocate</p>\r\n\r\n<br /><p><strong>For Student</strong><strong>:-</strong></p>\r\n\r\n<p>Student ID card Photo Copy.<br />\r\nLeave letter from School/College/University<br />\r\nBirth certificate (Only for Child &amp; infant).</p>\r\n\r\n<br/><p><strong>Others:-</strong></p>\r\n\r\n<p>Marriage certificate copy ( if spouse name not mentioned in the Passport )<br />\r\n&nbsp;Fixed Deposit Copy with Certificate from Bank.<br />\r\nSanchay Patra Copy with Certificate from Bank.<br />\r\nShare documents.<br />\r\nAsset Valuation (Summary of Property, Bank Statement, Fixed Deposit, and other Financial Documents).<br />\r\nTIN Certificate/ Tax return copy<br />\r\nCredit card copy + Statement&nbsp; ( if )</p>\r\n\r\n<br/><p><strong>Sponsor&#39;s documents: if&nbsp;</strong>\r\n&nbsp;\r\n <br/>Passport copy<br />\r\nInvitation Letter<br />\r\nTenancy agreement/lease agreement copy<br />\r\nBank statement copy - if possible<br />\r\nProfessional documents copy - if possible&nbsp;</p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><strong>Visa Fee Per Person: BDT 22,600/- (Visa fee can be changed at any time)&nbsp;<br />\r\nVisa Processing Fee: 4,500/-&nbsp; payable to GenZ Travels.<br />\r\nNote: Service charges can be changed without prior notice.<br />\r\nNote: Visa issuance rights reserved by the Embassy</strong></p>\r\n',
  },
  {
    pathFor: '/visa/schengen',
    title: 'Schengen Visa Processing',
    subTitle: 'Visa assistance for Europe Schengen countries',
    image: schengen,
    feature: [
      'Business and conference visa',
      'Visit relatives and friends visa',
      'Tourist visa',
      'Official visit visa',
      'Airport transit visa',
      'Medical visa',
      'Seaman transit Visa',
    ],
    description: [
      `We provide one of the very best Schengen visa processing services in Bangladesh. Not only tourist visas but also we provide the best business visa processing service for Schengen countries from Bangladesh. We also provide the best Schengen Domestic employee visa from Bangladesh. With a combined experience of 18+ years in the field, we provide the best Schengen Journalist and media visa service in Bangladesh.`,
      `<strong>Our service includes:</strong> Profile assessment – Consulting – Full application – 1 Appointment fix – Briefing session. <br/>
        <strong>Service excludes: </strong> Notary, translation, transport, embassy fee & any other costs except what is included above.<br/>
        <strong>Time: </strong> Agency processing time minimum 10 working days. Embassy visa issuance time after interview minimum 3 working days.`,
      `<strong>We have been providing visa services for:</strong> Doctors – Professors – Engineers – Defence personnel – Law enforcement officials – Media personalities – Celebrities – Ship crew members – Garment industry personnel – Businessmen – VIP/CIP – Foreign Expats – Bankers – UN Officials – NGO Staff – Public & Private service holders – Local & International corporations.`,
    ],
    visaRequirements: 'Not available',
  },
  {
    pathFor: '/visa/canada',
    title: 'Canada Visa Processing',
    subTitle: 'Comprehensive support for Canada visa applications',
    image: canada,
    feature: [
      'Business visa',
      'Tourist visa',
      'Exchange visitor visa',
      'Express entry visa',
    ],
    description: [
      `We provide one of the very best Canada visa processing services in Bangladesh. Not only tourist visas but also we provide the best business visa processing service for Canada from Bangladesh. We also provide the best Canada Domestic employee visa from Bangladesh. With a combined experience of 18+ years in the field, we provide the best Canada Journalist and media visa service in Bangladesh.`,
      `<strong>Our service includes:</strong> Profile assessment – Consulting – Full application – 1 Appointment fix – Briefing session. <br/>
        <strong>Service excludes: </strong> Notary, translation, transport, embassy fee & any other costs except what is included above.<br/>
        <strong>Time: </strong> Agency processing time minimum 10 working days. Embassy visa issuance time after interview minimum 3 working days.`,
      `<strong>We have been providing visa services for:</strong> Doctors – Professors – Engineers – Defence personnel – Law enforcement officials – Media personalities – Celebrities – Ship crew members – Garment industry personnel – Businessmen – VIP/CIP – Foreign Expats – Bankers – UN Officials – NGO Staff – Public & Private service holders – Local & International corporations.`,
    ],
    visaRequirements:
      "<p className='my-3 text-prime font-bold'><em>GenZ Travels! Facilitates you with United States visa from Bangladesh.</em></p>\r\n\r\n<p><strong>Tourist Visa for the USA- Information</strong></p>\r\n\r\n<p><strong>Submission Place</strong>:&nbsp;Madani Avenue, Baridhara, Dhaka - 1212.<br />\r\n<strong>Passport Pick-Up Point</strong>:&nbsp;VFS Global, 4th Floor, Delta Life Tower, Plot 37, Road 90, North Avenue, Gulshan 2, Dhaka - 1212.</p><br/><p><strong>Basic Document/information for online submission</strong><strong>:-</strong></p>\r\n\r\n<p className='mt-1'>\r\n1. All passports<br />\r\n2. Visiting Card.<br />\r\n3. Recent Two (02) Copy Photo. (2 inch&nbsp; X 2 inch, White background)<br />\r\n4. National Identity Card Copy.<br />\r\n5. Parents &amp; Spouse Information. ( Name, Date of Birth &amp; Birth Place)<br />\r\n6. Names, addresses and phone numbers of present Employer or school<strong> </strong><br />\r\n7. Monthly salary in local currency &amp; designation (If employed)<br />\r\n8. Provide your previous &nbsp;employment information, if &nbsp;applicable, Employer name, address, Telephone number, Job Title, Supervisor&rsquo;s Name, Dates of Employment (From-to)<br />\r\n9. List all educational Institutions you attend (If applicable)Give the name of Institution, address, course of study, and Dates of attendance (From-To)<br />\r\n10. Are any of the following people in the U.S(Father, mother, son, daughter, husband, wife, brother,sister, Fiance )if yes gives the name .relation, and status(LPR, U.S citizen, studying, Working, etc)<br />\r\n11. Previous visited countries&#39; name</p>\r\n\r\n\r\n <br/><p><strong>Documents need to carry at the time of the Interview:</strong></p>\r\n\r\n <br/><p><strong>For Business Person</strong><strong>:- </strong></p>\r\n\r\n<p>1. Personal Bank Statement / Company Bank Statement&nbsp;of Last Six (06) Months.<br />\r\n2. Renewal Trade License.<br />\r\n3. Memorandum for Limited Company.<br />\r\n4. Import/Export Certificate</p>\r\n\r\n <br/><p><strong>For Job Holder</strong><strong>:-</strong></p>\r\n\r\n<p>1. Personal Bank Statement&nbsp;<br />\r\n2. No Objection Certificate ( NOC )<br />\r\n3. G.O (Government Order) for Official Passport<br />\r\n4. BMDC Certificate for Doctor&nbsp;<br />\r\n5. BAR Council Certificate for Advocate<br />\r\n6. Retirement Documents for Retired Person</p>\r\n\r\n<br/><p><strong>For Student</strong><strong>:-</strong></p>\r\n\r\n<p>1. Student ID card Photo Copy.<br />\r\n2. Birth Certificate ( Only for Child &amp; infant). </p>\r\n\r\n <br/><p><strong>Other supporting documents</strong> &nbsp;(<strong>a</strong>) Marriage certificate &nbsp;(<strong>b</strong>) Document of properties (c<strong>&nbsp;)&nbsp;</strong>Bluebook photocopy of the car if any (d<strong>)</strong> Document of other income if any (<strong>e</strong>) All documents of financial solvency like FDR/ Share business/ other savings/Security Deposit /Cash investment (f) TIN certificate &amp; Tax return copy</p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><strong>NB. Please Note all of the expenditure for visa processing purposes is strictly nonrefundable. Visa information &amp; different charges can be changed at any time without prior notice. We provide only assistance and not any guarantee of getting visas. Please check the updated visa information when you apply. This information sheet is prepared by us which are little bit more details than the embassy requirements. Please note you need to carry all necessary and relevant documents during the interview in the embassy.</strong></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><strong>Embassy Visa fee BDT 22,250/-<br />\r\n<br />\r\n***&nbsp;GenZ Travels Visa Processing&nbsp;fee: BDT 4,000/- for a single person***</strong></p>\r\n\r\n<p><strong>For any specific query, please call +8801898777394<br />\r\nE-mail us:&nbsp;info@genztravels.net</strong></p>\r\n",
  },
  {
    pathFor: '/visa/australia',
    title: 'Australia Visa Processing',
    subTitle: 'Expert visa services for Australia',
    image: australia,
    feature: [
      'Visitor Visa',
      'Business Visitor Visa',
      'Temporary Work Visa',
      'Transit Visa',
      'Medical Treatment visa',
    ],
    description: [
      `We provide one of the very best Australia visa processing services in Bangladesh. Not only tourist visas but also we provide the best business visa processing service for Australia from Bangladesh. We also provide the best Australia Domestic employee visa from Bangladesh. With a combined experience of 18+ years in the field, we provide the best Australia Journalist and media visa service in Bangladesh.`,
      `<strong>Our service includes:</strong> Profile assessment – Consulting – Full application – 1 Appointment fix – Briefing session. <br/>
        <strong>Service excludes: </strong> Notary, translation, transport, embassy fee & any other costs except what is included above.<br/>
        <strong>Time: </strong> Agency processing time minimum 10 working days. Embassy visa issuance time after interview minimum 3 working days.`,
      `<strong>We have been providing visa services for:</strong> Doctors – Professors – Engineers – Defence personnel – Law enforcement officials – Media personalities – Celebrities – Ship crew members – Garment industry personnel – Businessmen – VIP/CIP – Foreign Expats – Bankers – UN Officials – NGO Staff – Public & Private service holders – Local & International corporations.`,
    ],
    visaRequirements:
      '<p className=\'my-3 text-prime font-bold\'><em>GenZ Travels! Facilitates you with Australia visa from Bangladesh.</em></p>\r\n\r\n<p><strong>Tourist Visa for <a name="_GoBack">AUSTRALIA</a>- Information</strong></p>\r\n\r\n<p><strong>Submission Place</strong>: VFS Global Bangladesh Pvt. Ltd.Delta Life Tower (4th Floor), Plot # 37, Road # 90, North Avenue, Gulshan 2, Dhaka 1212.</p><br/><p><strong>Basic Document</strong><strong>:-</strong></p>\r\n\r\n<p>Six (06) Months Valid Passport with Old Passport if have one.<br />\r\nPersonal Bank Statement /&nbsp;Company Bank Statement&nbsp;for the Last Six (06) Months.<br />\r\nBank Solvency Certificate<br />\r\nVisiting Card.<br />\r\nRecent Two (02) Copy Photo.&nbsp;(35 mm X 45 mm, White background),&nbsp;not older than 03 months<br />\r\nNational Identity Card Copy.<br />\r\nIncome Tax Certificate ( Last 03 Years )</p>\r\n\r\n<br/><p><strong>For Business Person</strong><strong>:-&nbsp;</strong></p>\r\n\r\n<p>Renewal Trade License.<br />\r\nCertificate of Incorporation and Memorandum of your Company (only pages, where director&#39;s names are mentioned). (If you are an owner-director of a company)<br />\r\nOffice Pad / Company Letter Head Pad<br />\r\nImport / Export Certificate - if any</p>\r\n\r\n<br/><p><strong>For Job Holder:-</strong></p>\r\n\r\n<p>No Objection Certificate (NOC)<br />\r\nSalary Certificate<br />\r\nPay Slips - if any<br />\r\nG.O (Government Order) for Official Passport<br />\r\nBMDC certificate for Doctor&nbsp;<br />\r\nBAR Council Certificate for Advocate</p>\r\n\r\n<br/><p><strong>For Student</strong><strong>:-</strong></p>\r\n\r\n<p>Student ID card photocopy.<br />\r\nLeave letter from school, college, or university<br />\r\nBirth Certificate (only for children &amp; infants).</p>\r\n\r\n<br/><p><strong>Others:-&nbsp;</strong></p>\r\n\r\n<p>Marriage Certificate Copy (If Spouse name not mentioned in Passport)<br />\r\nOther financial documents ( Fixed deposit/Sanchay Patra/Share documents ) - if any<br />\r\nCredit card statement - if any<br />\r\nAsset Valuation (Summary of Property, Bank Statement, Fixed Deposit, and Other Financial Documents).<br />\r\nFamily information ( Parents, Spouse, Child &amp; Sibling&#39;s name, date of birth &amp; current country of residence )&nbsp;</p>\r\n\r\n<br/><p><strong>Sponsor documents : (if any )</strong></p>\r\n\r\n<p>1. Invitation Letter<br />\r\n2. Passport copy<br />\r\n3. Tenancy agreement copy/Driving License Copy (Any documents for address verification)<br />\r\n4. Bank statement - is possible</p>\r\n\r\n <br/><p><strong>Online visa fee: 20,800/- (Visa fee can be changed any time) Excluding&nbsp;Bio-metric &amp; Health check-up fees.</strong></p>\r\n\r\n<br/><p><strong>GenZ Travels Visa Processing&nbsp;fee: 4,500/- per person.<br />\r\n*** Note: Document scanning charges excluded***<br />\r\n*** Service charge can be changed without prior notice ***<br />\r\n***&nbsp;Documents in Bangla must be submitted along with a translation in English***</strong></p>\r\n\r\n<br/><p><strong><em>NB. Please&nbsp;Note all of the expenditure for visa processing purposes is strictly non-refundable. Visa information &amp; different charges can be changed at any time without prior notice. We provide only assistance and not any guarantee of getting visas. Please check the updated visa information when you apply. This information sheet is prepared by us and is a little bit more details than the embassy requirements.</em></strong></p>\r\n',
  },
  {
    pathFor: '/visa/japan',
    title: 'Japan Visa Processing',
    subTitle: 'Complete Japan visa services for various purposes',
    image: japan,
    feature: ['Tourist Visa', 'Business Visa'],
    description: [
      `We provide one of the very best Japan visa processing services in Bangladesh. Not only tourist visas but also we provide the best business visa processing service for Japan from Bangladesh. We also provide the best Japan Domestic employee visa from Bangladesh. With a combined experience of 18+ years in the field, we provide the best Japan Journalist and media visa service in Bangladesh.`,
      `<strong>Our service includes:</strong> Profile assessment – Consulting – Full application – 1 Appointment fix – Briefing session. <br/>
        <strong>Service excludes: </strong> Notary, translation, transport, embassy fee & any other costs except what is included above.<br/>
        <strong>Time: </strong> Agency processing time minimum 10 working days. Embassy visa issuance time after interview minimum 3 working days.`,
      `<strong>We have been providing visa services for:</strong> Doctors – Professors – Engineers – Defence personnel – Law enforcement officials – Media personalities – Celebrities – Ship crew members – Garment industry personnel – Businessmen – VIP/CIP – Foreign Expats – Bankers – UN Officials – NGO Staff – Public & Private service holders – Local & International corporations.`,
    ],
    visaRequirements:
      "<p className='my-3 text-prime font-bold'><em>GenZ Travels! Facilitates you with Japan visa from Bangladesh.</em></p>\r\n\r\n<p><strong>Japan Visa Requirement:</strong></p>\r\n\r\n<p><strong>For Sight-seeing</strong><br />\r\n&nbsp;1. Application form<br />\r\n&nbsp;2. Valid Passport<br />\r\n&nbsp;3. Old Passport (if any)<br />\r\n&nbsp;4. Two Photos (2 inch X 1.4 inch)<br />\r\n&nbsp;5. Airline Booking Slip (two ways)<br />\r\n&nbsp;6. Hotel Booking document during stay in Japan<br />\r\n&nbsp;7. Invitation letter (if you have a guarantor)<br />\r\n&nbsp;8. Document certifying or explaining relations to the guarantor (if you have a guarantor)<br />\r\n&nbsp;9. Document certifying financial capabilities<br />\r\n&nbsp;(a) If the travel expenses are borne by applicants<br />\r\n&nbsp;&nbsp;(i) Tax-Income certificate (if any)<br />\r\n&nbsp;&nbsp;(ii) Bank Statement<br />\r\n&nbsp;(b) If the travel expenses are borne by a guarantor living in Japan<br />\r\n&nbsp;&nbsp;(i) Guarantee letter<br />\r\n&nbsp;&nbsp;(ii) Tax certificate, Bank statement or Income certificate (any one)<br />\r\n&nbsp;&nbsp;(iii) Citizen registration or certificate of foreigner registration and passport copy</p>\r\n\r\n<p>10. Marriage Certificate (If Married)</p>\r\n\r\n<br/><p><strong>For Official or Diplomat</strong><br />\r\n&nbsp;1. Application form<br />\r\n&nbsp;2. Valid Passport<br />\r\n&nbsp;3. Two Photos (see photo requirement)<br />\r\n&nbsp;4. Note Verbal or Government Order<br />\r\n&nbsp;5. Invitation letter (if any)<br />\r\n&nbsp;6. Flight Schedule</p>\r\n\r\n<br/><p><strong>Visa Fee: No fee for Bangladesh national.</strong></p>\r\n\r\n<p><strong>Passport Delivery&nbsp;Usually&nbsp;five (05) working days after interview</strong></p>\r\n\r\n<p><strong>Submission of Visa Application&nbsp;&nbsp;</strong><strong>09:00am~11:00am (</strong><strong>Sunday to Thursday)</strong></p>\r\n\r\n<p>&nbsp;</p>\r\n\r\n<p><strong>Visa processing fee : 1000/-</strong><br />\r\n<strong>Note: Service charge can be changed without prior notice.</strong><br />\r\n<strong>Note: Visa issuance rights reserved by the Embassy.</strong></p>\r\n",
  },
  {
    pathFor: '/visa/russia',
    title: 'Russia Visa Processing',
    subTitle: 'Apply for Russia visas with our professional support',
    image: russia,
    feature: ['Tourist Visa', 'Business Visa'],
    description: [
      `We provide one of the very best Russia visa processing services in Bangladesh. Not only tourist visas but also we provide the best business visa processing service for Russia from Bangladesh. We also provide the best Russia Domestic employee visa from Bangladesh. With a combined experience of 18+ years in the field, we provide the best Russia Journalist and media visa service in Bangladesh.`,
      `<strong>Our service includes:</strong> Profile assessment – Consulting – Full application – 1 Appointment fix – Briefing session. <br/>
        <strong>Service excludes: </strong> Notary, translation, transport, embassy fee & any other costs except what is included above.<br/>
        <strong>Time: </strong> Agency processing time minimum 10 working days. Embassy visa issuance time after interview minimum 3 working days.`,
      `<strong>We have been providing visa services for:</strong> Doctors – Professors – Engineers – Defence personnel – Law enforcement officials – Media personalities – Celebrities – Ship crew members – Garment industry personnel – Businessmen – VIP/CIP – Foreign Expats – Bankers – UN Officials – NGO Staff – Public & Private service holders – Local & International corporations.`,
    ],
    visaRequirements: 'Not available',
  },
  {
    pathFor: '/visa/hongkong',
    title: 'Hong Kong Visa Processing',
    subTitle: 'Apply for Hong Kong visas with our professional support',
    image: hongKong,
    feature: ['Tourist Visa', 'Work Visa', 'Study Visa'],
    description: [
      `We provide one of the very best Hong Kong visa processing services in Bangladesh. Not only tourist visas but also we provide the best business visa processing service for Hong Kong from Bangladesh. We also provide the best Hong Kong Domestic employee visa from Bangladesh. With a combined experience of 18+ years in the field, we provide the best Hong Kong Journalist and media visa service in Bangladesh.`,
      `<strong>Our service includes:</strong> Profile assessment – Consulting – Full application – 1 Appointment fix – Briefing session. <br/>
        <strong>Service excludes: </strong> Notary, translation, transport, embassy fee & any other costs except what is included above.<br/>
        <strong>Time: </strong> Agency processing time minimum 10 working days. Embassy visa issuance time after interview minimum 3 working days.`,
      `<strong>We have been providing visa services for:</strong> Doctors – Professors – Engineers – Defence personnel – Law enforcement officials – Media personalities – Celebrities – Ship crew members – Garment industry personnel – Businessmen – VIP/CIP – Foreign Expats – Bankers – UN Officials – NGO Staff – Public & Private service holders – Local & International corporations.`,
    ],
    visaRequirements:
      "<p className='my-3 text-prime font-bold'><em>GenZ Travels! Facilitates you with Hong Kong (Cathay Pacific Airline) visa from Bangladesh.</em></p>\r\n\r\n<p><strong>HONG KONG VISA REQUIREMENTS (BUSINESS/LEISURE/TRANSIT)</strong><br />\r\n<br />\r\n1. Application form - ID1003A, ID520 &amp; Authority Letter signed by the applicant. (Application form will be provided by GenZ Travels)<br />\r\n2. Photocopies of the passport with all visas and endorsements. If there is no visa in the passport, submit a photocopy of the full passport. (Original Passport must be shown at the time of application submission).<br />\r\n3. Forwarding letter (on company letterhead will be added value) mentioning the purpose &amp; plan of the visit (To - The Director of Immigration, Immigration Department, Hong Kong).<br />\r\n4. One recent photograph (45*50 mm) as specified in Form ID 1003A (Please affix it with glue).<br />\r\n5. Flight arrangement (PNR) &amp; accommodation (Hotel booking if overnight stay) in Hong Kong.<br />\r\n6. Bank statement with Solvency Certificate - at least the last six&nbsp;months (Company + Personal). Outstanding balance should be minimum 4-5 lacs.<br />\r\n7. Latest TIN certificate in English (Company + Personal) with TAX return acknowledgment and Certificate copy (last 2 years)<br />\r\n8. Photocopy of Business registration certificate/Trade License Translated into English and notarized.<br />\r\n9. For the employee- Employment certificate mentioning with joining date, designation &amp; salary.<br />\r\n10. One additional set of all documents must be submitted along with visa applications.</p>\r\n\r\n<p>11. NID (with English translated and Notary public).</p>\r\n\r\n<br/><p><strong>Sponsor Documents,&nbsp;if applicable:</strong><strong>&nbsp;</strong></p>\r\n\r\n<p>-&nbsp;Company chop (for applications in which the sponsor is a company)</p>\r\n\r\n<p>-&nbsp;Business Registration Certificate (for applications in which the sponsor is a company)</p>\r\n\r\n<p>-&nbsp;Hong Kong identity card and/or travel document (pages showing personal particulars, latest condition and limit of stay/landing slip and any amendments made, such as those relating to personal particulars or document validity) and/or latest &ldquo;e-Visa&rdquo; (if applicable) [for a non-permanent resident of the HKSAR only] (for applications in which the sponsor is an individual)</p>\r\n\r\n<p>-&nbsp;Other supporting documents<br />\r\n<br />\r\n<strong>Terms &amp; Conditions:</strong><br />\r\n<br />\r\n* Visa fee- BDT 5,000 + 1000 GenZ Travels processing fee (Business/Leisure/Transit) non-refundable.<br />\r\n* Processing time: minimum 8&ndash;10&nbsp;weeks.<br />\r\n&nbsp;</p>\r\n",
  },
]
