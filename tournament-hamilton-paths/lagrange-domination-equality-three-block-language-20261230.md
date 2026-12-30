# Exact three-block normal form for rooted domination equality

Extends the [complete 21-obstruction theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/137f836ade5961d4eda9f9a58d8893a0dc482918) and its 36 marked spine-word basis. This is an exact all-length census for the *fixed marked core and transitive spine* chart, not all unlabeled tournaments.

## 1. A direct grammar

Use the same z,a,b core orientation z->a->b->z and three-bit letters 0..7 (bit i says the spine vertex points toward core i). From the certified 34 forbidden pairs and two forbidden words 003,277, the zero-slack language is the **disjoint union** of the three-block bank

    {6,7}* {4,5}* {0,1}*

and the following four exceptional families (a,b>=0, x in {0,7}):

    7^a 3 0^b
    7^a 0 3 0^b
    7^a 2
    7^a 2 x 0^b.

All alphabets in the three-block bank are disjoint. Here superscript * denotes any finite word, including empty; exponents on individual symbols denote repetition.

Proof directly from the forbidden list. If neither 2 nor 3 occurs, the forbidden cross-block pairs are exactly those pointing against the stated block order, and all within-block pairs are allowed. The two three-letter obstructions involve 2 or 3, so impose nothing more. If 3 occurs, it is unique, cannot coexist with 2, can be preceded only by 7s and at most one 0 (003 forbidden, 07 forbidden), and can be followed only by zeros. This gives the first two exceptional rows. If 2 occurs, it is unique, can be preceded only by 7s and followed only by zeros or at most one 7 before all remaining zeros (277 and 07 forbidden). This gives the last two rows. Each displayed form avoids every forbidden pair and triple, proving both directions without a new search.

## 2. Exact count and growth

A marked spine of length n in the main bank is specified by its three block lengths (nonnegative, sum n) and one binary choice at each site. There are 2^n binom(n+2,2). For n>=1, the four exceptional rows contain n, n-1, 1, and 2(n-1) words respectively. Thus

    L_0=1,
    L_n=2^n binom(n+2,2)+4n-2    (n>=1).

The generating function is

    L(z) = 2 - 6/(1-z) + 4/(1-z)^2 + 1/(1-2z)^3
         = (1-9z^2+12z^3+8z^4-16z^5)/[(1-z)^2(1-2z)^3].

First counts 1,8,30,90,254,690,1814,4634,11550,28194. The 111-state exact avoidance DFA produces precisely the formula for all n=0..99 in independent integer recurrence replay. The proof above gives all n.

Among the 8^n marked core-plus-transitive-spine charts, equality density is
    binom(n+2,2)4^(-n)+(4n-2)8^(-n).
In particular three independent binary sectors, not an unmarked scalar, give the polynomial correction to exponential decay. Conditional on equality and on the main bank, the ordered block-length compositions are exactly uniform. Their proportions converge to uniform area measure on the simplex (Dirichlet(1,1,1)), and the exceptional family has probability O(1/(n 2^n)). This is a distribution of literal marked words, not a uniform random tournament theorem.

## 3. Sharp finite observation size

The 111-state avoidance DFA minimizes to exactly eight states, of which seven are accepting and one is the rejecting sink. Number states 0..7, initial state 0, transition columns letters 0..7:

    1 2 3 4 5 5 6 0
    2 2 7 4 7 7 7 7
    2 2 7 7 7 7 7 7
    4 7 7 7 7 7 7 4
    4 7 7 7 7 7 7 7
    2 2 7 7 5 5 7 7
    2 2 7 7 5 5 6 6
    7 7 7 7 7 7 7 7

The grammar gives this table directly: 0 is the leading-7 start, 1 is after a single 0, 2 is the final {0,1} block, 3 is immediately after 2, 4 allows only trailing zeros, 5 is the middle {4,5} block, 6 the leading {6,7} block after a 6. State 7 rejects permanently. Every state is reachable. Their accepting-single-letter sets are distinct, except the sink also rejects empty while all other states accept it. Thus any two distinct states have a suffix of length at most one distinguishing them; no smaller deterministic DFA recognizes the language.

Moreover the characteristic function of the zero-slack language has rational Hankel rank **7**, distinct from the quantitative slack rank 90. Use suffixes empty,1,2,3,4,6,7. Evaluate their acceptance on states 0..6; their columns are respectively
    (1,1,1,1,1,1,1),
    (1,1,1,0,0,1,1),
    (1,0,0,0,0,0,0),
    (1,1,0,0,0,0,0),
    (1,0,0,0,0,1,1),
    (1,0,0,0,0,0,1),
    (1,0,0,1,0,0,1).
They successively recover every coordinate by integer differences, so the minor is unimodular. The seven-state nonreject linear representation attains that rank over every field. This separates **decision memory**, quantitative slack memory and unmarked counts.

## Archive bridges

- [Berggren descendant angle language](https://github.com/eliottcassidy2000/math/commit/41ac0e9d6b520cba181f684ec207ab714b242b68): exact finite-state density from physical branch labels, analogous to the exact three marked binary sectors here.
- [Mixed three-port attachment criterion](https://github.com/eliottcassidy2000/math/commit/3c1d70e34378a0138961f4587ae2d913c74daa08): a small set of marked boundary directions decides compatibility; the four exceptional families likewise retain the precise 2 and 3 letters.
- [Ribbon observable semantic basis](https://github.com/eliottcassidy2000/math/commit/fe44e86f443f41a14a5d2778dfdb7bc747454398): short suffixes recover actual state distinctions. Here one-letter suffixes already give a unimodular full-read bank.
- [Peer unary transition sieve](https://github.com/eliottcassidy2000/each-problem/commit/f93dbe84e74167ce11b355917b158d8c69bf7bfa): this supplies the literal language that the original mixed-letter question sought; unary recurrence alone would not count the three separate monotone sectors.

The rooted domination-equality classification is complete. Chan–Pak's unrestricted Hamilton-count coverage is still open.