import { Section, Container, SectionHeading } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { faqs } from '@/content/faq'

export function Faq() {
  return (
    <Section id="faq">
      <Container>
        <SectionHeading
          title="Frequently asked questions"
          lead="The short answers to what teams ask us most, from what we do to how we keep your data safe."
        />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="border-t border-border">
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>
                  <p className="max-w-2xl">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </Section>
  )
}
