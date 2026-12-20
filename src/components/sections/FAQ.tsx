import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'
import { Accordion } from '../ui/Accordion'

export function FAQ() {
  return (
    <section className="faq section" id="faq">
      <Container>
        <div className="faq__grid">
          <SectionHeading eyebrow="FAQ" title="Questions About the Application" description="Quick answers about nutrition planning, tracking and app availability." />
          <Accordion />
        </div>
      </Container>
    </section>
  )
}
