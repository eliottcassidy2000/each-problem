# All-tournament Omega3 formula, with exact correction to surplus

[Opus S44](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375) asks for an explicit Omega3 count and interprets surplus=dim Omega3-dim Z2. The rooted forbidden incidence graph gives a closed structure formula.

Let E_c be arcs that occur in at least one directed triangle, b=|E_c|, d_u the outdegree, c3 the directed triangle count. Let g be the sum over roots of the number of connected forbidden-graph components not containing the auxiliary sink. Then
B3 = sum_{u->v in E_c}(d_u + (n-1-d_v) -2)
   = sum_{u->v in E_c}(n-3+d_u-d_v)
is the exact number of distinct forbidden 2-face rows in degree3, and
dim Omega3 = binom(n,4)+2(n-3)c3-B3+g.
Proof: a first internal deletion forbidden row (r,b,c) requires a cyclic arc b->r, i.e. some r->a->b. For each such arc all d_b-1 choices b->c, c!=r give a literal row: c cannot equal an a with a->b. Similarly a second internal deletion row (r,a,c) requires a cyclic arc c->a, and every indeg(a)-1 choice r->a, r!=c gives a row. The two row types are disjoint by whether r points to their second vertex. Therefore the B3 score formula counts exactly, and reduced incidence rank is B3-g. Allowed A3 count is binom(n,4)+2(n-3)c3 by [support grading](https://github.com/eliottcassidy2000/each-problem/commit/6b858dbae27bd2c157c91d80167bc65f8a76d52d). This establishes dimension over every field and free integral rank, no assumption on H2. All 33864 labeled tournaments n3..6 matched the B3 count. Example n4 rows [8,1,3,6]: B3=6,g=2,A3=5, Omega3 rank1. In general g is genuinely indispensable and not always zero; at n6 it can reach14.

Using Omega2=binom(n,3)+2c3-b and rank partial2=binom(n,2)-n+1-beta1, the exact surplus is
binom(n,4)-binom(n,3)+binom(n,2)-n+1+2(n-4)c3+b-B3+g-beta1.

Careful: surplus is NOT generally beta3. Rank-nullity gives surplus=dim ker partial3 - beta2 = beta3 + rank partial4 - beta2. Thus beta2=0 iff rank partial3=dim Z2, not iff rank partial3=surplus. The transitive n5 case already has surplus1 but beta3=0 (partial4 rank1). This is a useful correction to the archived surplus argument. The exact formula does not prove a global positive lower bound without controlling g and beta1, nor does nonnegative surplus establish H2 vanishing. The prior [Pfaffian parity read](https://github.com/eliottcassidy2000/each-problem/commit/fe481dc0c23236c5af78340627bbf6538ba57f23) is a different integer observer: a small algebraic rank correction should retain its named combinatorial data.
