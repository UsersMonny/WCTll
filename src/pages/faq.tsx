import { useState } from 'react'
import Layout from '@/components/Layout'
import Head from 'next/head'

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "What is AhhChip?",
      answer: "AhhChip is an AI-powered job matching platform that helps job seekers find the perfect opportunities based on their CV and preferences. We use machine learning to match your skills and experience with relevant job postings."
    },
    {
      question: "How does the AI matching work?",
      answer: "Our AI analyzes your CV to understand your skills, experience, and career trajectory. It then compares this with job requirements to provide personalized job recommendations that are most relevant to your profile."
    },
    {
      question: "Is AhhChip free to use?",
      answer: "Yes! Job seekers can use AhhChip completely free. You can upload your CV, browse jobs, set up alerts, and track applications at no cost."
    },
    {
      question: "How do I upload my CV?",
      answer: "After creating an account, navigate to the CV section and click 'Add New CV'. You can upload your resume in PDF or DOCX format. Our system will automatically extract relevant information."
    },
    {
      question: "Can I apply to multiple jobs?",
      answer: "Absolutely! You can apply to as many jobs as you like. All your applications will be tracked in the 'My Jobs' section where you can monitor their status."
    },
    {
      question: "How do job alerts work?",
      answer: "Job alerts notify you when new positions matching your criteria are posted. You can set up multiple alerts with different keywords, locations, and job types. Choose to receive notifications instantly, daily, or weekly."
    },
    {
      question: "Can I edit my CV after uploading?",
      answer: "Yes! You can edit your profile information anytime from the CV section. Changes will automatically update your job matching profile."
    },
    {
      question: "How do I track my applications?",
      answer: "Go to the 'My Jobs' section and click on the 'Applications' tab. Here you'll see all your submitted applications and their current status (Applied, Interview, Offer, or Rejected)."
    },
    {
      question: "What companies use AhhChip?",
      answer: "AhhChip partners with companies across various industries including technology, marketing, finance, healthcare, and more. New companies join our platform regularly."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We take data security seriously. Your personal information and CV are encrypted and stored securely. We never share your data with third parties without your explicit consent. Read our Privacy Policy for more details."
    }
  ]

  return (
    <>
      <Head>
        <title>FAQ - AhhChip</title>
      </Head>
      <Layout>
        <div className="info-page">
          <div className="info-container">
            <h1>Frequently Asked Questions</h1>
            <p className="info-subtitle">Find answers to common questions about AhhChip</p>
            
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div key={index} className={`faq-item ${activeIndex === index ? 'active' : ''}`}>
                  <button 
                    className="faq-question"
                    onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <i className={`fas fa-chevron-${activeIndex === index ? 'up' : 'down'}`}></i>
                  </button>
                  {activeIndex === index && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="info-section" style={{ marginTop: '3rem', textAlign: 'center' }}>
              <h2>Still have questions?</h2>
              <p>Can&apos;t find the answer you&apos;re looking for? Please contact our support team.</p>
              <a href="/contact-us" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>
                <i className="fas fa-envelope"></i> Contact Us
              </a>
            </div>
          </div>
        </div>
      </Layout>
    </>
  )
}
