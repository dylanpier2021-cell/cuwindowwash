import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { getPost } from '@/lib/posts';
import ArticleLayout from '@/components/ArticleLayout';

const post = getPost('how-often-should-you-clean-your-windows')!;

export const metadata: Metadata = buildMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
  image: post.image,
});

export default function Post() {
  return (
    <ArticleLayout meta={post}>
      <p>
        It is one of the most common questions I get, and it is a good one. How often should you really have your windows
        professionally cleaned? The honest answer is that it depends on your property, your surroundings, and what you
        want your windows to do for you. Let me walk you through how I think about it so you can land on a schedule that
        makes sense for your home or business.
      </p>

      <h2>The simple rule of thumb</h2>
      <p>
        For most homes in the Champaign-Urbana area, cleaning your windows once or twice a year keeps them looking great
        without overdoing it. A lot of homeowners like to book a cleaning in the spring, after the pollen and winter grime
        have built up, and then again in the fall to clear away the dust and debris that blow around before winter. Two
        visits a year covers the seasons that are hardest on glass.
      </p>
      <p>
        For businesses, the math is different. Storefronts and offices usually benefit from cleaning every month or every
        quarter, simply because more people see them and first impressions matter. A cafe with heavy foot traffic might
        want monthly visits, while a quiet professional office might be perfectly happy with a quarterly schedule.
      </p>

      <h2>What changes the answer</h2>
      <p>
        A rule of thumb is a starting point, not a law. Several things can push you toward more frequent cleanings:
      </p>
      <ul>
        <li>
          Lots of trees and landscaping. Pollen, sap, and falling leaves leave residue on glass faster than you might
          expect.
        </li>
        <li>
          Sprinkler systems. Hard water from sprinklers and runoff can leave mineral spots that get tougher to remove the
          longer they sit.
        </li>
        <li>
          Busy roads or construction nearby. Dust and road grime settle on windows quickly when traffic is heavy.
        </li>
        <li>
          Pets and kids. Nose prints and little handprints are a sign of a happy home, but they do add up on the glass.
        </li>
        <li>
          A storefront that depends on curb appeal. If clean windows are part of how you attract customers, more frequent
          visits pay for themselves.
        </li>
      </ul>

      <h2>Why waiting too long costs you</h2>
      <p>
        It can be tempting to stretch the time between cleanings, but there is a catch. The longer dirt, hard water, and
        mineral deposits sit on glass, the harder they are to remove. In some cases, long-term mineral buildup can begin
        to etch the surface of the glass, which is a problem no amount of cleaning fully reverses. Staying on a reasonable
        schedule is not just about looks. It helps protect the windows themselves.
      </p>

      <h2>How to decide what is right for you</h2>
      <p>
        Start with the simple rule of thumb, once or twice a year for homes and monthly or quarterly for businesses, then
        adjust based on your surroundings. If you have a lot of trees, sprinklers, or a high-traffic storefront, lean
        toward the more frequent end. If your property is more sheltered and lower traffic, you can comfortably go less
        often.
      </p>
      <p>
        The best part is that you do not have to figure it out alone. When I come out to give you a free quote, I am happy
        to take a look and recommend a rhythm that fits your specific situation. There is never any pressure to sign up
        for a plan you do not want. Some folks book a single cleaning and call me again when they feel like it, and that
        is completely fine.
      </p>
      <p>
        If your windows are overdue for some attention, reach out for a free quote. Whether you want a one-time refresh or
        a regular schedule, I will help you keep your glass clear all year long.
      </p>
    </ArticleLayout>
  );
}
