# CCoomSSSSA Hackathon

# Problem Statement

## Contents

- [99 AR](#99-ar)
- [Domain 1: Orbital](#domain-1-orbital)
  - [Challenge I: Junk Jam](#challenge-i-junk-jam)
  - [Challenge II: Thread the Needle](#challenge-ii-thread-the-needle)
- [Domain 2: Subsidence](#domain-2-subsidence)
  - [Challenge: Sink City](#challenge-sink-city)
- [Domain 3: Biosecurity](#domain-3-biosecurity)
  - [Challenge I: Resist Resistance](#challenge-i-resist-resistance)
  - [Challenge II: Clean Bite](#challenge-ii-clean-bite)
- [People and the Future](#people-and-the-future)
- [Final Advice](#final-advice)
- [Domain Resources](#domain-resources)

## 99 AR

In 99 years after Rebuild (2199), the promise of renewal has given way to crisis.

Unprecedented growth and unchecked expansion have produced hyper-optimised systems that cause more harm than good. Society and future generations now bear the environmental and existential costs of:

- Unchecked industrialisation
- Resource exploitation
- Reckless technological expansion
- Decades of negligence
- Systemic short-termism

These risks have compounded over time and now threaten the stability of civilisation itself.

The Doomsday Clock, maintained by the Bulletin of the Atomic Scientists, symbolically represents how close humanity is to global catastrophe. Midnight represents catastrophe. The clock currently stands at seven seconds to midnight, the closest it has ever been.

Even at the edge of midnight, the future is not yet written. Mitigating catastrophic risks is an urgent priority. Humanity must confront these threats, safeguard what remains, and create a future worth sustaining.

## Domain 1: Orbital

For decades, humanity has launched an unprecedented number of satellites to meet growing demands for communications, monitoring, and intelligence.

Decommissioned satellites are either deorbited or moved to designated graveyard orbits. However, disposal efforts cannot keep pace with the growing number of objects in orbit. Collisions can trigger the Kessler effect, in which debris strikes satellites and creates additional debris.

The International Space Organisation (ISO) tracks approximately 500,000 orbital objects. Millions more remain undetected because they are small and travel at high speeds. This debris threatens the satellite infrastructure that humanity relies on, including vital communications and monitoring services.

You are working with the ISO in New York City to address this crisis.

### Challenge I: Junk Jam

More than 100,000 active satellites operate among the debris, mostly in low Earth orbit.

Once satellites are in orbit, upgrades must be carried out in space, and replacement missions are slow. Most debris fragments are difficult to track, so collision avoidance alone is insufficient. Large, inactive satellites also drift nearby, while destroying or breaking one apart would create more debris.

**Task:** Design a solution that reduces the number of satellites that are destroyed or vulnerable to debris. Assume that your hardware can be delivered into orbit.

**Resource:** The `satellites.csv` dataset is described in [Domain 1: Orbital](#domain-1-orbital).

### Challenge II: Thread the Needle

A crucial scout rover mission must launch to map Titan's surface. Before it can begin, the spacecraft must navigate the existing debris.

Fragments occupy the same orbits as active satellites, making collision-free launch windows rare and brief. Every manoeuvre burns costly fuel, and even a tiny fragment can destroy an unprotected spacecraft.

**Task:** Launch and navigate an intact spacecraft to its destination without leaving additional debris behind. New fragments may appear without warning, so account for uncertainty in your plan.

**Resource:** The orbital cross-section diagram and `satellites.csv` dataset are described in [Domain Resources](#domain-resources).

## Domain 2: Subsidence

Jakarta, Indonesia, has struggled to keep pace with its rapidly growing population. The increasingly vertical megacity now houses 53 million people.

Decades of groundwater extraction to meet the city's water demands have depleted its aquifers. This has accelerated land subsidence and destabilised the ground beneath the city's infrastructure.

North Jakarta has sunk between 6 and 8 metres over the past decade. Coastal districts are therefore increasingly exposed to rising tides and flooding. Without reliable forecasts of where or when further subsidence will occur, urban planning cannot keep pace with the changing ground conditions.

Coastal sub-districts flood during every high tide. The city's coastal defences are nearing their structural limits because seawalls sink alongside the land they protect. Rising waters increasingly threaten critical infrastructure, power stations, and flood pumps that are vital to the city's survival.

### Challenge: Sink City

Replenishing aquifers alone cannot restore land to its original elevation. The weight of the city continues to compress the ground and accelerate subsidence. No alternative to groundwater extraction has been implemented, and many residents still depend on groundwater as their primary water supply.

**Task:** Design a solution that enables Jakarta to withstand or adapt to ongoing, long-term land subsidence, with a primary focus on protecting the population and critical infrastructure.

Your solution must account for Jakarta's continued reliance on groundwater and ensure that mitigation efforts do not reduce access to essential water supplies.

## Domain 3: Biosecurity

Hyderabad, India, now houses 40 million people and has become one of the world's largest pharmaceutical manufacturing hubs.

Rapid expansion has contributed to an escalating antimicrobial resistance (AMR) crisis. Pharmaceutical production generates large volumes of industrial wastewater containing residual antibiotics. When discharged into regional waterways, these residues encourage the emergence and spread of antibiotic-resistant bacteria, often called superbugs.

As AMR escalates, conventional antibiotics are becoming less effective. Common bacterial infections that were once treatable can now become fatal. Seven out of ten common bacterial infections in Hyderabad are currently resistant to first-line antibiotics.

Hyderabad remains vital to the global supply of essential medicines. Disrupting pharmaceutical production is not viable, so the region must contain the AMR crisis without compromising its medicine supply.

### Challenge I: Resist Resistance

Pharmaceutical manufacturing waste remains a significant source of antibiotic pollution.

Removing antibiotic residues from large volumes of industrial wastewater requires substantial infrastructure, energy, and resources. In addition, some treatment processes generate contaminated by-products that create further disposal and environmental challenges.

**Task:** Develop a solution that addresses pharmaceutical manufacturing waste and reduces its contribution to AMR without disrupting medicine production.

### Challenge II: Clean Bite

Drug-resistant bacteria have spread into agricultural soils, irrigation systems, and aquaculture environments.

These bacteria can enter the food supply through contaminated produce and seafood, exposing consumers to food-borne illnesses and increasing vulnerability to infection. The contamination threatens both public health and Hyderabad's long-term food security.

**Task:** Develop a solution that safeguards Hyderabad's food supply despite existing long-term contamination.

## People and the Future

When developing your solution, consider both people and future generations. Your solution should address the whole system and remain effective over the long term.

### People

Evaluate the impact of your solution on individuals and communities. Consider:

- Fair labour practices
- Community engagement
- Local ownership of the solution
- The needs of residents with limited access to resources
- Technology that is plausible by 2199 and usable by affected communities

Affected residents and local communities should help direct the solution rather than simply receive it.

### Future

Each crisis in this scenario was engineered by systems intended to help humanity but pushed too far. The consequences have been left to future generations.

Design solutions that deliver benefits beyond immediate gains and demonstrate effectiveness 10 or more years from now. Consider long-term consequences for humanity and the environment, ensuring that progress in one area does not come at the expense of another. Take a sustainable and forward-looking approach.

## Final Advice

Focus on **one challenge** from this problem statement.

A comprehensive, well-researched solution to a single, clearly defined problem is more effective than a weak attempt to address several issues.

### Presentation

Your final submission is a **7-minute presentation** to an expert judging panel, followed by **5 minutes of questions**.

The judges will assess solutions using these criteria:

- Research and contextual background
- Creativity of the solution
- Demonstration of feasibility
- Overall presentation

Present your idea as though you are pitching it to an advisory board. A coded demonstration or designed solution component may be helpful, but implementation is not required. You must convince the judges that your solution is feasible and effective.

Participants have a wide range of technical skills. Judging will prioritise creativity and innovation over technical complexity.

The Hackathon Team can provide support during the event through Discord or in person. Experienced mentors are available in person and online, and personalised workshops may help improve the practical aspects of your solution or presentation.

If an aspect of the scenario is not clearly defined, you may make reasonable assumptions, provided that you explain and justify them.

Good luck!

## Domain Resources

### Domain 1: Orbital

#### Satellites CSV dataset

The `satellites.csv` dataset is not currently included in this repository. It is intended to list every orbit object that can be tracked, including its position, owner, and condition.

Each entry includes:

- Unique object ID
- Status
- Owner
- Purpose
- Launch year
- Lifespan
- Size
- Mass

Entries describing debris also identify the satellite from which the debris originated and that satellite's original mission.

Each object's orbit is described by:

- **Band:** The orbital band
- **Altitude:** Height above Earth
- **Inclination:** Tilt relative to the equator
- **RAAN:** Right ascension of the ascending node, the location where the orbit crosses the equator heading north
- **Eccentricity:** How oval the orbit is
- **True anomaly:** The object's current position along its orbit

#### Orbital cross-section diagram

An illustrative orbital cross-section is referenced as a domain resource but is not currently included in this repository.
