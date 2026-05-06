import { Container } from '@/components/shared/container/Container'
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'NUVO | Privacy Policy',
  description: 'Privacy Policy',
}

export default function PrivacyPolicy() {
  return (
    <div className="w-full bg-[#141115]">
      <Container className="py-8 md:py-20 text-[#D0CFD0]">
        <h1 className="text-[32px] md:text-[52px] text-center font-bold capitalize uppercase">
          Privacy Policy
        </h1>
        <p className="text-center pb-8">Last Updated: Nov 23, 2023</p>

        <p className="pb-4">
          This privacy policy (the “
          <span className="text-white font-bold">Privacy Policy</span>”)
          explains how NUVO Technology Ltd. (“
          <span className="text-white font-bold">we</span>”, “
          <span className="text-white font-bold">our</span>” and “
          <span className="text-white font-bold">us</span>”) collects, uses,
          stores and discloses information about users (“
          <span className="text-white font-bold">users</span>”, “
          <span className="text-white font-bold">you</span>” and “
          <span className="text-white font-bold">your</span>”) through our
          websites, forums and blogs (collectively the “
          <span className="text-white font-bold">Sites</span>”) and our web
          applications and other online products and services (collectively, the
          “<span className="text-white font-bold">Services</span>”) or when you
          otherwise interact with us.
        </p>
        <p className="pb-4">
          By using the Sites or the Services, you accept the terms of this
          Privacy Policy and our terms of service (the “
          <span className="text-white font-bold">Terms of Service</span>”), and
          consent to our collection, use, disclosure, and retention of your
          information as described in this Privacy Policy. If you have not done
          so already, please also review our Terms of Service. The Terms of
          Service contain provisions that limit our liability to you and require
          you to resolve any dispute with us on an individual basis and not as
          part of any class or representative action. If you do not agree with
          any part of this Privacy Policy or our Terms of Service, then please
          do not use the Sites or any of the Services.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          1. Collection of Information
        </h2>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          (a) You Provide To Us
        </h3>

        <p className="pb-4">
          We collect information you provide directly to us. This may include:
        </p>

        <ul className="list-disc pl-8 mb-4">
          <li className="mb-2">
            <strong>(i)</strong> contact information, such as email address;
          </li>
          <li className="mb-2">
            <strong>(ii)</strong> feedback and correspondence, such as
            information you provide in your responses to surveys, when you
            participate in market research activities, report a problem with the
            Services, receive customer support or otherwise correspond with us;
          </li>
          <li className="mb-2">
            <strong>(iii)</strong> usage information, such as information about
            how you use the Services and interact with us; and
          </li>
          <li className="mb-2">
            <strong>(iv)</strong> marketing information, such as your
            preferences for receiving marketing communications and details about
            how you engage with them.
          </li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          (b) Automatically Collected Information
        </h3>

        <p className="pb-4">
          When you access or use the Sites or our Services, we automatically
          collect information about you, which may include:
        </p>

        <ul className="list-disc pl-8 mb-4">
          <li className="mb-2">
            <strong>(i)</strong> Log Information: We may collect log information
            about your use of the Sites and the Services, including the type of
            browser you use, access times, pages viewed, your IP address and the
            page you visited before navigating to the Sites or our Services.
          </li>
          <li className="mb-2">
            <strong>(ii)</strong> Device Information: We may collect information
            about the computer or mobile device you use to access the Sites and
            our Services, including the hardware model, operating system and
            version, unique device identifiers, and mobile network information.
          </li>
          <li className="mb-2">
            <strong>(iii)</strong> Information Collected by Cookies and Other
            Tracking Technologies: We may use various technologies to collect
            information, including cookies and web beacons. Cookies are small
            data files stored on your hard drive or in device memory that help
            us improve the Sites, our Services and your experience, see which
            areas and features of the Sites and our Services are popular and
            count visits. Web beacons are electronic images that may be used in
            the Sites and our Services or emails and help deliver cookies, count
            visits and understand usage and campaign effectiveness. For more
            information about cookies and how to disable them, please see "Your
            Choices" below.
          </li>
          <li className="mb-2">
            <strong>(iv)</strong> We may also use Google Analytics to help us
            offer you an optimized user experience. You can find more
            information about Google Analytics' use of your personal data here:{' '}
            <Link
              href="https://policies.google.com/privacy?hl=en"
              target="_blank"
              className="text-white underline"
            >
              https://policies.google.com/privacy?hl=en
            </Link>
          </li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          (c) Information We Collect from Other Sources
        </h3>

        <p className="pb-4">
          We may obtain information from other sources, including third parties,
          and combine that with information we collect through the Sites and our
          Services.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          (d) Information We Will Never Collect
        </h3>

        <p className="pb-4">
          We will never ask you to share your private keys or wallet seed. Never
          trust anyone or any site that asks you to enter your private keys or
          wallet seed.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          2. Use of Information
        </h2>

        <p className="pb-4">
          We use the information we collect to enable you to access and use and
          otherwise provide, maintain, and improve the Sites and our Services.
          We may also use the information we collect to:
        </p>

        <ul className="list-disc pl-8 mb-4">
          <li className="mb-2">
            <strong>(i)</strong> send you technical notices, updates, security
            alerts and support and administrative messages and to respond to
            your comments, questions and customer service requests;
          </li>
          <li className="mb-2">
            <strong>(ii)</strong> communicate with you about products, services,
            offers, and events offered by us and others, and provide news and
            information we think will be of interest to you, which may be
            provided by any means, including by e-mail, in-app notifications,
            push notifications and display advertising;
          </li>
          <li className="mb-2">
            <strong>(iii)</strong> personalize your experience when you visit or
            use the Sites or our Services;
          </li>
          <li className="mb-2">
            <strong>(iv)</strong> administer contests, promotions, surveys and
            other Service features;
          </li>
          <li className="mb-2">
            <strong>(v)</strong> monitor and analyze trends, usage and
            activities in connection with the Sites and our Services;
          </li>
          <li className="mb-2">
            <strong>(vi)</strong> comply with applicable laws, lawful requests
            and legal processes, including responding to court orders or
            requests from regulatory authorities;
          </li>
          <li className="mb-2">
            <strong>(vii)</strong> generate aggregate or de-identified data and
            use such data for any lawful purpose, including research and
            analytics; and
          </li>
          <li className="mb-2">
            <strong>(viii)</strong> detect, investigate and prevent fraudulent
            transactions and other illegal activities, enforce our agreements
            with users (including our Terms of Service) and protect our rights
            and property and of others.
          </li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          3. Sharing of Information
        </h2>

        <p className="pb-4">
          We do not share or sell the personal information that you provide us
          with other organizations without your express consent, except as
          described in this Privacy Policy. We disclose personal information to
          third parties under the following circumstances:
        </p>

        <ul className="list-disc pl-8 mb-4">
          <li className="mb-2">
            <strong>(i)</strong> with vendors, consultants and other service
            providers who need access to such information to carry out work on
            our behalf, including hosting, email and database services;
          </li>
          <li className="mb-2">
            <strong>(ii)</strong> in response to a request for information if we
            believe disclosure is in accordance with, or required by, any
            applicable law, regulation or legal process;
          </li>
          <li className="mb-2">
            <strong>(iii)</strong> if we believe your actions are inconsistent
            with our user agreements or policies (including our Terms of
            Service), or to protect our rights, property and our safety or that
            of others;
          </li>
          <li className="mb-2">
            <strong>(iv)</strong> in connection with, or during negotiations of,
            any proposed or actual merger, sale of company assets, financing,
            securitization, insuring, acquisition of all or a portion of our
            business by another company, or bankruptcy transaction or
            proceeding;
          </li>
          <li className="mb-2">
            <strong>(v)</strong> between and among us and our current and future
            parents, affiliates, subsidiaries and other companies under common
            control and ownership; and
          </li>
          <li className="mb-2">
            <strong>(vi)</strong> With your consent or at your direction.
          </li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          4. Advertising and Analytics Services Provided by Others
        </h2>

        <p className="pb-4">
          We may allow others to provide analytics services and serve
          advertisements on our behalf across the internet and in applications.
          These entities may use cookies, web beacons, device identifiers and
          other technologies to collect information about your use of the Sites
          or the Services and other websites and applications, including your IP
          address, web browser, mobile network information, pages viewed, time
          spent on pages or in apps, links clicked and conversion information.
          This information may be used by us and others to, among other things,
          analyze and track data, determine the popularity of certain content,
          deliver advertising and content targeted to your interests on the
          Sites and our Services and other websites and better understand your
          online activity. For more information about interest-based ads, or to
          opt out of having your web browsing information used for behavioral
          advertising purposes, please visit{' '}
          <Link
            href="http://www.aboutads.info/choices"
            target="_blank"
            className="text-white underline"
          >
            www.aboutads.info/choices
          </Link>{' '}
          (or{' '}
          <Link
            href="http://www.youronlinechoices.eu/"
            target="_blank"
            className="text-white underline"
          >
            http://www.youronlinechoices.eu/
          </Link>{' '}
          if you are a resident of the European Economic Area).
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          5. Security
        </h2>

        <p className="pb-4">
          We take reasonable measures to help protect information about you from
          loss, theft, misuse and unauthorized access, disclosure, alteration
          and destruction.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          6. Data Retention
        </h2>

        <p className="pb-4">
          We store the information we collect about you for as long as is
          necessary for the purposes for which we originally collected it, or
          for other legitimate business purposes, including to meet our legal or
          other regulatory obligations, prevent fraud, resolve disputes,
          troubleshoot problems, assist with any investigation, enforce our
          Terms of Service, and other actions permitted by law. There is no
          single retention period applicable to the various types of personal
          information collected. Please contact us if you would like to delete
          any personal information we hold about you. We also reserve the right
          to continue to hold personal information about you to the extent it is
          required to be held by us by law, rule or regulation.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          7. Disclaimer About Sharing Personal Information Online
        </h2>

        <p className="pb-4">
          You acknowledge that when sharing personal information online, there
          is always a risk of data breaches, including data breaches in which
          third parties unlawfully access our systems or the systems of our
          third-party providers, which store personal information.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          8. Limitation on Liability
        </h2>

        <p className="pb-4">
          While we take measures to protect personal information, you agree that
          in no event will we, our suppliers, partners, licensors, dealers,
          representatives, associates or affiliates and each of their respective
          officers, directors, employees, shareholders, representatives and
          agents (collectively, the "
          <span className="text-white font-bold">NUVO Parties</span>") be liable
          to you or any other person in any way in contract, tort (including
          negligence), civil liability or otherwise for any claims, damages,
          obligations, losses, liabilities, costs, debts or expenses (including
          but not limited to lawyer's fees and disbursements), whether direct,
          indirect, special, economic, incidental, consequential, punitive or
          exemplary, including without limitation loss of revenue, data,
          anticipated profits or lost business, howsoever caused, including by
          way of negligence, arising from, related to or connect with the loss
          or theft of your personal information. You agree that if,
          notwithstanding the other provisions of this Privacy Policy, a NUVO
          Party is found to be liable for any claims, proceedings, liabilities,
          obligations, damages, losses or costs, such NUVO Party's liability
          shall in no event exceed the amount you paid to us hereunder during
          the 6-month period prior to the date on which such claim arose.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          9. Transfer of Information to Other Countries
        </h2>

        <p className="pb-4">
          We are based in Singapore. However, we may transfer personal
          information to outside agents or service providers (including our
          affiliates acting in this capacity) that perform services on our
          behalf, such as customer service and support, marketing and analytics,
          data hosting or processing services or similar services. Some of these
          service providers may be located outside of Singapore, including the
          United States, and as a result your personal information may be
          processed in the United States or elsewhere outside of Singapore,
          where local laws may permit foreign government and national security
          authorities to access personal information in certain circumstances.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          10. Residents of the European Economic Area
        </h2>

        <p className="pb-4">
          If you are a resident of the European Economic Area ("
          <span className="text-white font-bold">EEA</span>"), you have certain
          rights and protections under the law regarding the processing of your
          personal data. Any reference to "personal information" in this Privacy
          Policy should be understood as referring to "personal data", defined
          under the General Data Protection Regulation ("
          <span className="text-white font-bold">GDPR</span>") as "any
          information relating to an identified or identifiable natural person
          ("
          <span className="text-white font-bold">data subject</span>"); an
          identifiable natural person is one who can be identified, directly or
          indirectly, in particular by reference to an identifier such as a
          name, an identification number, location data, an online identifier or
          to one or more factors specific to the physical, physiological,
          genetic, mental, economic, cultural or social identity of that natural
          person".
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          (a) Legal Basis for Processing
        </h3>

        <p className="pb-4">
          If you are a resident of the EEA, when we process your personal data
          we will only do so in the following situations:
        </p>

        <ul className="list-disc pl-8 mb-4">
          <li className="mb-2">
            <strong>(i)</strong> with your consent;
          </li>
          <li className="mb-2">
            <strong>(ii)</strong> to perform the Services you have requested
            from us or, upon your request, to take the steps necessary to
            provide you with such Services; or
          </li>
          <li className="mb-2">
            <strong>(iii)</strong> in the furtherance of our legitimate
            interests in maintaining business relationships and communicating
            with you as a business contact, about our activities and Services
            and providing, securing and improving our Services.
          </li>
        </ul>

        <p className="pb-4">
          You have consented to the processing of your personal data for one or
          more specific purposes. We consider that our legitimate interests are
          in compliance with the GDPR and your legal rights and freedoms. You
          have the right to object to any of this processing and, if you want
          to, please contact us at the contact details indicated below.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          (b) Data Subject Requests
        </h3>

        <p className="pb-4">
          If you are a resident of the EEA, you have the right to access
          personal data we hold about you and to ask that your personal data be
          corrected, erased, or transferred. You may also have the right to
          object to, or request that we restrict, certain processing. If you
          would like to exercise any of these rights, you can contact us as
          indicated below. Please note that the limitation or deletion of your
          personal data may mean we will be unable to provide our Services. You
          also have the right to receive your personal data in a
          machine-readable format and have the data transferred to another party
          responsible for data processing.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          (c) Questions or Complaints
        </h3>

        <p className="pb-4">
          If you are a resident of the EEA and have a concern about our
          processing of personal data that we are not able to resolve, you have
          the right to lodge a complaint with the data privacy authority where
          you reside. For contact details of your local Data Protection
          Authority, please see:{' '}
          <Link
            href="http://ec.europa.eu/justice/data-protection/article-29/structure/data-protection-authorities/index_en.htm"
            target="_blank"
            className="text-white underline"
          >
            http://ec.europa.eu/justice/data-protection/article-29/structure/data-protection-authorities/index_en.htm
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          11. Your Choices
        </h2>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          (a) Account Information
        </h3>

        <p className="pb-4">
          You may update, correct or delete information about you at any time by
          emailing us at{' '}
          <Link
            href="mailto:hi@nuvosphere.io"
            target="_blank"
            className="text-white underline"
          >
            hi@nuvosphere.io
          </Link>
          . Please note that we may retain cached or archived copies of
          information about you for a certain period of time. You can request to
          change contact choices, opt-out of our sharing with others, and update
          your personal information and preferences.
        </p>

        <ul className="list-disc pl-8 mb-4">
          <li className="mb-2">
            <strong>(i) Cookies</strong>
            <br />
            Most web browsers are set to accept cookies by default. If you
            prefer, you can usually choose to set your browser to remove or
            reject browser cookies. Please note that if you choose to remove or
            reject cookies, this could affect the availability and functionality
            of the Sites and our Services.
          </li>
        </ul>

        <p className="pb-4 font-bold text-l">
          NOTE FOR NuvoOne and NuvoMe USERS: Please ensure you enable cookies in
          order for NuvoOne and NuvoMe (located at{' '}
          <Link
            href="https://one.nuvosphere.io"
            target="_blank"
            className="text-white underline"
          >
            https://one.nuvosphere.io
          </Link>{' '}
          and{' '}
          <Link
            href="https://me.nuvosphere.io"
            target="_blank"
            className="text-white underline"
          >
            https://me.nuvosphere.io
          </Link>
          ) to operate properly. If you disable cookies, NuvoOne and NuvoMe will
          not function and you will not be able to use the Service as intended.
        </p>

        <ul className="list-disc pl-8 mb-4">
          <li className="mb-2">
            <strong>(ii) Promotional Communications</strong>
            <br />
            You may opt out of receiving promotional communications from us by
            following the instructions in those communications or by emailing us
            at{' '}
            <Link
              href="mailto:hi@nuvosphere.io"
              target="_blank"
              className="text-white underline"
            >
              hi@nuvosphere.io
            </Link>
            . If you opt out, we may still send you non-promotional emails, such
            as those about your account or our ongoing business relations.
          </li>

          <li className="mb-2">
            <strong>(iii) Google Analytics</strong>
            <br />
            You may exercise choices regarding the use of cookies from Google
            Analytics by going to{' '}
            <Link
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              className="text-white underline"
            >
              https://tools.google.com/dlpage/gaoptout
            </Link>{' '}
            and downloading the Google Analytics Opt-out Browser Add-on.
          </li>
        </ul>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          12. Changes to this Privacy Policy
        </h2>

        <p className="pb-4">
          We may change this Privacy Policy at any time. We encourage you to
          periodically review this page for the latest information on our
          privacy practices. If we make any changes, we will change the Last
          Updated date above.
        </p>

        <p className="pb-4">
          Any modifications to this Privacy Policy will be effective upon our
          posting of the new terms and/or upon implementation of the changes to
          the Sites (or as otherwise indicated at the time of posting). In all
          cases, your continued use of the Sites or the Services after the
          posting of any modified Privacy Policy indicates your acceptance of
          the terms of the modified Privacy Policy.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          13. Eligibility
        </h2>

        <p className="pb-4">
          If you are under the age of majority in your jurisdiction of
          residence, you may use the Sites or the Services only with the consent
          of or under the supervision of your parent or legal guardian. If we
          learn that we have received any information directly from a child
          under age 13 without first receiving his or her parent's verified
          consent, we will use that information only to respond directly to that
          child (or his or her parent or legal guardian) to inform the child
          that he or she cannot use the Site or the Services and subsequently we
          will delete that information.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          14. Additional Clause for Compliance with Google's API Service User
          Data Policy
        </h2>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          1. Handling of Google User Data
        </h3>

        <p className="pb-4">
          In compliance with the Google API Service User Data Policy, we have
          implemented additional measures for handling Google user data accessed
          through our services. This clause supplements our existing privacy
          policy and specifically addresses the requirements set by Google.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          2. Scope and Limitation of Google User Data Usage:
        </h3>

        <p className="pb-4">
          We only use Google user data to enhance user experience and provide
          our services. This data is strictly limited to the purposes described
          in this privacy policy and is not used for any other reasons.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          3. Transparency in Data Collection:
        </h3>

        <p className="pb-4">
          We clearly disclose the nature of Google user data we collect, which
          includes data required for optimizing service functionality and
          improving user experience.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          4. User Consent and Control:
        </h3>

        <p className="pb-4">
          Users have full control over their Google user data. We ensure that
          users are informed about the data being collected and have the ability
          to opt-in or out of specific data collection practices.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          5. Data Sharing and Third-Party Disclosure:
        </h3>

        <p className="pb-4">
          Google user data is not shared with third parties except as necessary
          for the provision of our services or as required by law. Any sharing
          of data is conducted with user consent and in compliance with
          applicable privacy laws.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          6. Security of Data:
        </h3>

        <p className="pb-4">
          We are committed to protecting the security of Google user data. We
          employ industry-standard practices and security measures to safeguard
          such data against unauthorized access, alteration, and misuse.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          7. Data Retention Policy:
        </h3>

        <p className="pb-4">
          Google user data is retained only for as long as necessary to provide
          the services requested by the user or to comply with our legal
          obligations. Users have the right to request deletion of their data in
          accordance with our data retention policy.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          8. Compliance and Cooperation with Google's Policies:
        </h3>

        <p className="pb-4">
          We continuously monitor our compliance with Google's policies and
          cooperate fully with Google in the event of any data audits or
          inquiries regarding the handling of Google user data.
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">
          9. Changes to this Clause:
        </h3>

        <p className="pb-4">
          If any changes are made to this clause, they will be communicated
          promptly to our users through updates to our privacy policy. Continued
          use of our services after such changes will constitute acceptance of
          the new terms.
        </p>

        <p className="pb-4">
          By using our services, you acknowledge and agree to the terms set out
          in this clause, in addition to the terms of our overall privacy
          policy.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4 term-gradient-text">
          15. Contact Us
        </h2>

        <p className="pb-4">
          If you have any questions about this Privacy Policy, please contact us
          at:{' '}
          <Link
            href="mailto:hi@nuvosphere.io"
            target="_blank"
            className="text-white underline"
          >
            hi@nuvosphere.io
          </Link>
        </p>
      </Container>
    </div>
  )
}
