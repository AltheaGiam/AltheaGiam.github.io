<svelte:head>
  <title>Blogs</title>
</svelte:head>

<!-- TODO: Make this look nicer eventually with own color choices and not app dev coloring, lol -->

<h1 class="text-center">Blog Page</h1>

<article>
  <p class="text-2xl">
    <time datetime="2026-12-29">December 29 2026 </time>
  </p>
  <p>
    Today I started a daily journal to jot down what I learned, or maybe even
    relearned at work. Also started a Clojure journey.
  </p>
  <br />
  <p>Basics of clojure; as compared to JavaScript</p>
  <p>
    Clojure is in a family of languages called Lisp (List Processing); it is
    primarily a functional programming language
  </p>
  <p>
    Some obvious differences; parenthesis and prefix notation. <br />

    JavaScript has parenthesis of course; but not quite like how Clojure uses
    it.<br />

    For example: A simple JavaScript function:<code>`add(2,3)`</code> <br />
    Now in Clojure:<code>(add 2 3)</code> <br />
    Bigger example: JavaScript:
  </p>
  <pre> <code> function add(a,b) &#123;
        return a + b;
      &#125;</code
    ></pre>
  <br />
  Clojure:
  <pre><code
      >(defn add [a b]
        (+ a b))</code
    ></pre>

  Different syntax is of course to be expected and will have to be learned. Such
  as declaring variables. JavaScript:<code>const name = "Althea";</code>
  Clojure: <code>(def name "Althea")</code>

  <p>
    Luckily, some things are familiar like <code>let</code> for local variables.<br
    /> Not so luckily...how it's used (not why) syntax wise will also have to take
    some adjustment
  </p>
  <p>
    JavaScript: <code> const x = 5; const y = 10; console.log(x + y); </code>
  </p>
  <p>
    Clojure: <code>(let[x 5 y 10](println( + x y)))</code><br />
    Where did that return run off to? Sort of like arrow function in JavaScript;
    Clojure automatically returns the value of the last evaluated expression.
  </p>
  <p>
    Freedom from semicolons! Just kidding; they are used for starting comments
    in Clojure, much like the double backslash for JavaScript
  </p>
  <p>
    Clojure shouldn't be coded on an empty stomach either; since kebab-case is
    the style of choice <br />
    Example: <code>my-variable-name</code>
  </p>
  <p>
    Keywords! They are a distinct data type in Clojure, commonly used as keys in
    maps. <br />
    Example: <code>&#123;:name "Althea" :age 30&#125;</code>
  </p>
</article>

<article>
  <p class="text-2xl"><time datetime="2026-12-30">December 30 2026</time></p>
  <a
    href="https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically"
    >Automatic Deployment to Github Pages</a
  >
  <p>
    Setting up the automatic deployment to keep my site up to date was simple,
    following the guide I found on github.<br />
    The only hiccup that occurred; was the svelte starter template I had used to
    create this repo; was expecting a server. GitHub Pages host static websites,
    so I had to adjust the setup accordingly.
    <br />
    Also learned, to be careful when quickly setting up rulesets to protect branches
    and block yourself from your own repo, lol.
  </p>
</article>
