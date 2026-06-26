import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { getPost } from '@/lib/posts';
import ArticleLayout from '@/components/ArticleLayout';

const post = getPost('what-to-expect-from-a-professional-visit')!;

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
        If you have never hired a window cleaner before, you might not be sure what the whole thing looks like. Will it be
        messy? Do you need to be home? How long does it take? These are all fair questions, and I would rather you know
        exactly what to expect than wonder about it. Here is a friendly walk-through of a professional window cleaning
        visit from start to finish.
      </p>

      <h2>Step one: the free quote</h2>
      <p>
        It starts with a conversation. You reach out through the website form, a call, or a text, and you tell me a little
        about your property. The address, roughly how many windows you have, and what you are hoping to get cleaned. From
        there I give you a clear, fair quote with no surprises. If anything about your windows is unusual or going to
        affect the price, I will tell you up front. I would rather under-promise and over-deliver than spring a surprise on
        you later.
      </p>

      <h2>Step two: scheduling that works for you</h2>
      <p>
        Once you are happy with the quote, we pick a time that fits your schedule. For homes, that might be a weekday
        morning while you are at work or a time when you are around, whatever you prefer. For businesses, we work around
        your hours so the cleaning does not get in the way of your customers. I confirm the visit and what is included so
        we are both on the same page before I arrive.
      </p>

      <h2>Step three: a little easy prep</h2>
      <p>
        You do not need to do much to get ready. It helps if I can reach the windows, so clearing a path to any spots
        blocked by large furniture, fragile decorations, or parked vehicles makes the visit go smoothly. If interior
        cleaning is on the list, moving small items off the sills is appreciated, but it is not a big deal if you forget.
        I am used to working carefully around real homes and busy spaces.
      </p>

      <h2>Step four: the cleaning itself</h2>
      <p>
        This is where the magic happens. I clean the glass by hand with the right tools and technique for a genuinely
        streak-free finish, not just a quick wipe that pushes dirt around. Depending on what we agreed to, I take care of
        the whole window, which means:
      </p>
      <ul>
        <li>Interior and exterior glass cleaned to a clear, streak-free shine</li>
        <li>Screens removed and gently cleaned so airflow and views stay fresh</li>
        <li>Tracks and sills wiped out, clearing the dust, grime, and dead bugs that collect there</li>
        <li>Hard water spots treated and reduced where possible</li>
      </ul>
      <p>
        I work neatly and keep an eye on your floors, furniture, and landscaping the whole time. The goal is for the only
        evidence I was there to be brighter windows.
      </p>

      <h2>Step five: the walkthrough</h2>
      <p>
        Before I pack up, I take a look at the finished work, and I am glad to walk through it with you if you are around.
        If you spot anything you are not happy with, this is the moment to say so. I want you genuinely pleased with the
        result, and I will make it right. If you are not home, you can always reach out afterward with any questions.
      </p>

      <h2>After the visit</h2>
      <p>
        When I am done, your rooms feel brighter, your view is sharp, and your storefront looks its best. Many customers
        like to set up a loose rhythm at this point, maybe a cleaning each spring and fall for a home, or a recurring plan
        for a business. There is never any pressure. You are always welcome to simply call again whenever you want.
      </p>
      <p>
        That is the whole visit. Simple, tidy, and friendly from the first message to the final clear pane. If you are
        ready to see what your windows look like at their best, reach out for a free quote and we will get you on the
        schedule.
      </p>
    </ArticleLayout>
  );
}
