import Container from "./Container.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function LeetCodeStats() {
  return (
    <section id="leetcode-stats" className="section py-14 sm:py-18">
      <Container>
        <SectionHeading
          eyebrow="LeetCode"
          title="LeetCode Stats"
          subtitle="Track of my Data Structures and Algorithms practice through LeetCode. I continuously solve problems to improve problem-solving ability and strengthen my backend engineering fundamentals."
        />

        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="glass rounded-3xl p-3 sm:p-4 max-w-3xl w-full">
            <div className="overflow-hidden rounded-2xl bg-black/40">
              <img
                src="https://leetcard.jacoblin.cool/SUDARSHAN_MN?theme=dark&font=baloo&ext=contest"
                alt="Sudarshan M N LeetCode statistics"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>

          <a
            href="https://leetcode.com/u/SUDARSHAN_MN/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            View My LeetCode Profile
          </a>
        </div>
      </Container>
    </section>
  );
}
