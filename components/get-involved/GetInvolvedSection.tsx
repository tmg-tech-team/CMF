"use client";

import { useRef, useState } from "react";
import { ButtonLink, Card, buttonClass } from "@/components/ui/brand";
import EnquiryForm from "@/components/ui/EnquiryForm";

const options = ["Volunteering", "Becoming a Health Champion", "Attending an activity"];

export default function GetInvolvedSection() {
  const [option, setOption] = useState(options[0]);
  const formRef = useRef<HTMLHeadingElement>(null);

  const choose = (value: string) => {
    setOption(value);
    formRef.current?.focus({ preventScroll: true });
    formRef.current?.scrollIntoView();
  };

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-6">
        <Card tone="dark" id="donate" className="flex flex-col lg:col-span-3">
          <h2 className="text-3xl font-semibold">Support the Work</h2>
          <div className="my-5 space-y-3 leading-relaxed">
            <p>
              Your support can help make reliable health information and preventive health opportunities more
              accessible to underserved communities.
            </p>
            <p>
              Every contribution can help strengthen our education programmes, community outreach initiatives and
              partnerships that connect people to appropriate care.
            </p>
            <p>Together, we can help more people move from uncertainty to informed action.</p>
          </div>
          <div className="mt-auto">
            <ButtonLink href="/donate" tone="light">
              Donate
            </ButtonLink>
          </div>
        </Card>

        <Card id="volunteer" className="flex flex-col lg:col-span-3">
          <h2 className="text-3xl font-semibold">Give Your Time. Make a Difference.</h2>
          <div className="my-5 space-y-3 leading-relaxed">
            <p>We believe healthier communities are built through collective effort.</p>
            <p>
              Whether you have experience in community engagement, communications, administration, health education or
              programme support, there may be an opportunity to contribute to our work.
            </p>
            <p>
              Join our volunteer community and help extend the reach of responsible health education and community
              outreach.
            </p>
          </div>
          <div className="mt-auto">
            <button type="button" onClick={() => choose(options[0])} className={buttonClass()}>
              Become a Volunteer
            </button>
          </div>
        </Card>

        <Card id="partner" className="flex flex-col lg:col-span-2">
          <h2 className="text-3xl font-semibold">Partner With Us</h2>
          <div className="my-5 space-y-3 leading-relaxed">
            <p>
              We welcome partnerships with organisations and professionals committed to improving health awareness and
              access to preventive services.
            </p>
            <p>
              Whether through clinical expertise, programme sponsorship, community mobilisation, technical support or
              institutional collaboration, your partnership can help us reach more people and strengthen our work.
            </p>
          </div>
          <div className="mt-auto">
            <ButtonLink href="/partnership" tone="secondary">
              Explore a Partnership
            </ButtonLink>
          </div>
        </Card>

        <Card id="health-champion" className="flex flex-col lg:col-span-2">
          <h2 className="text-3xl font-semibold">Become a Health Champion</h2>
          <div className="my-5 space-y-3 leading-relaxed">
            <p>Healthier communities begin with informed people.</p>
            <p>
              Our Health Champions initiative seeks to equip vetted community members with the knowledge and skills to
              support health awareness, encourage preventive practices and guide people towards appropriate healthcare
              services.
            </p>
            <p>Champions work within defined roles and receive appropriate training and supervision.</p>
          </div>
          <div className="mt-auto">
            <button type="button" onClick={() => choose(options[1])} className={buttonClass("secondary")}>
              Register your interest
            </button>
          </div>
        </Card>

        <Card id="attend" className="flex flex-col lg:col-span-2">
          <h2 className="text-3xl font-semibold">Be Part of Our Community</h2>
          <div className="my-5 space-y-3 leading-relaxed">
            <p>
              We create opportunities for individuals, families and communities to learn, ask questions and engage with
              important health topics.
            </p>
            <p>
              No activities are open for registration yet. Leave your details and we will let you know when dates are
              confirmed.
            </p>
          </div>
          <div className="mt-auto">
            <button type="button" onClick={() => choose(options[2])} className={buttonClass("secondary")}>
              Hear about activities
            </button>
          </div>
        </Card>
      </div>

      <p className="mt-8 leading-relaxed">
        Volunteers do not act as medical practitioners unless they are appropriately qualified and authorised.
      </p>

      <Card className="mx-auto mt-14 max-w-3xl">
        <h2 ref={formRef} tabIndex={-1} className="mb-6 scroll-mt-32 text-3xl font-semibold outline-none">
          Tell us how you would like to take part
        </h2>
        <EnquiryForm
          idPrefix="involved"
          formType="Get Involved"
          categoryLabel="I am interested in"
          categories={options}
          category={option}
          onCategoryChange={setOption}
          messageLabel="Tell us about yourself and where you are based"
          submitLabel="Send"
          successText="Thank you. We have received your details."
          showSkills
        />
      </Card>
    </>
  );
}
