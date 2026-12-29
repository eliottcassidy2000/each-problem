# Transfer 940 — projective tournament charts and the elliptic/hyperelliptic Walsh register

Source: [Opus S432 / THM-1800](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723), literal broadcast. Corrects the proposed discriminant dictionary and supplies a precise binary-form/tournament link, including the user's earlier elliptic-curve and 3-to-5 themes. No Hamilton-extremality, BSD rank, or planar JC claim.

## 1. What is actually invariant?

Let q be an odd prime power congruent to 3 mod 4; chi is its quadratic character, chi(0)=0. For distinct named points P_i in P^1(F_q), lift each to a nonzero vector v_i and define skew signs S_ij=chi(det(v_i,v_j)). These are tournament signs because chi(-1)=-1. Replacing v_i by c_i v_i switches by the diagonal signs chi(c_i); applying g in GL_2 multiplies every edge sign by chi(det g), up to switches from changing representatives. Thus the projective invariant is a *switching class up to converse*; PSL_2 preserves switching, and the other determinant coset reverses it. The signed ordered triple products S_ij S_jk S_ki are switching invariant and alternating in their three labels. They determine the labeled switching class: choose switches making every edge from a fixed root positive; each remaining edge is read by the triple involving that root.

This does not make the triple product a cyclic-triangle indicator (switching the middle vertex of a transitive triangle makes it cyclic). The Vandermonde alternating line carries a single representation character, not a whole tournament. Nor does square cubic discriminant distinguish cyclic from transitive induced triples: over F_7 with steps {1,2,4}, the split-root cubics with roots {0,1,2} and {0,1,3} both have nonzero square discriminant, while the first triple is transitive and the second cyclic. For irreducible separable cubics the discriminant tests their Galois group A_3 versus S_3, not the orientation of a chosen set of physical residue sites. And the cyclic-triangle maximum n(n²-1)/24 is attained by EVERY regular odd-order tournament, not only doubly regular Paley boards: subtract sum_v binom(outdegree(v),2) from binom(n,3) and use strict convexity with fixed total score.

## 2. Four-root cross-ratio bits

Normalize an ordered frame to infinity,0,1,lambda by a projective coordinate; choose lifts v_infty=(1,0), v_x=(x,1). Then det(v_infty,v_x)=1 and det(v_x,v_y)=x-y. The possible converse caused by the normalization is recorded separately. Write a=chi(lambda), b=chi(lambda-1). These two bits give the whole remaining marked 4-root chart. Exactly

    #{lambda != 0,1 : (chi(lambda),chi(lambda-1))=(a,b)}
       = (q-2-a+b-ab)/4.

Indeed the one-character restricted sums are -1,+1 and the two-character sum is -1. For completeness the last identity follows for distinct roots A,B by completing the square or counting solutions y²=(x-A)(x-B); after an invertible affine change the equation becomes (u-y)(u+y)=nonzero constant, hence q-1 solutions and character sum -1. The count is valid over any odd q with chi(-1)=-1.

## 3. Exact fifth-root conditional law: one elliptic trace

Keep the frame infinity,0,1,lambda. A further finite site mu has three signs

    u=chi(mu), v=chi(mu-1), w=chi(mu-lambda).

Let N_lambda(u,v,w) count the possible mu outside {0,1,lambda}. Let E_lambda be the smooth Legendre curve y²=x(x-1)(x-lambda), with trace t_lambda=q+1-#E_lambda(F_q). Then

    8 N_lambda(u,v,w) =
       q-3 -(1+a)u +(1-b)v +(a+b)w
           -(1+ab)uv +(b-1)uw -(1+a)vw
           -t_lambda uvw.

Proof: expand the product of the three sign indicators (1+u chi(mu))(1+v chi(mu-1))(1+w chi(mu-lambda))/8. On the domain, every character is +/-1. Single-character sums are -(1+a),1-b,a+b (subtract the two omitted nonzero character values). Double-character sums are -1-ab,b-1,-1-a (full distinct-root quadratic sum -1, then subtract the unused anchor). The triple-character sum is -t_lambda, since the elliptic equation has one point at infinity and the three anchor roots give zero character values. This proves the formula.

Consequences:
- All one/two-sign marginals are functions of the *four-root* chart alone. The genuinely new Fourier coefficient of the fifth-root law is exactly the elliptic trace.
- Conversely, knowing a,b and even ONE named joint bin suffices to recover the trace. Two frames with same a,b have identical fifth-root laws iff their traces agree. Differences are a literal signed checkerboard, of magnitude |delta t|/8 in every bin.
- Integrality of the (+++) bin gives t_lambda ≡ q-6-a+b-ab mod 8. In particular same four-root marks force the trace difference to be a multiple of eight.
- At q=7, lambda=3 and lambda=5 both have (a,b)=(-1,+1), but traces +4 and -4 respectively. Their full signed laws differ by one in each bin, alternating parity. This is the first possible prime-field split (q=3 has only one lambda). Thus the four-root chart does not determine the fifth-site distribution, and the first interesting example occurs at the seven-site Paley prime.

No claim that these two elliptic curves have different rank over Q or that tournament isomorphism classes determine their global Hasse–Weil L-functions. These are finite-field marked distributions.

## 4. All-size extension: the 3-to-5 genus transition

Fix k distinct finite anchors A={a_1,...,a_k} in F_q and count the sign vector of chi(x-a_i) for x outside A. For J subset of [k], let

    B_J = sum_{x outside A} chi(prod_{j in J}(x-a_j)),
    N(s)=2^(-k) sum_J B_J prod_{j in J}s_j.

For empty J, B_empty=q-k. For nonempty J, subtract the known anchor-boundary corrections from the full character sum: omitted anchors in J give zero; omitted anchors outside J give products of their named pair signs. The full sum for |J|>=3 is the negative Frobenius trace of the smooth projective curve y²=prod_{j in J}(x-a_j), minus 1 when |J| is even (monic even degree has two rational infinity points), with genus floor((|J|-1)/2). For |J|=1,2 the full sums are 0,-1. This is the ordinary Walsh inversion identity applied to the literal signs.

The first nontrivial geometric register appears at three marks (genus one); five marks give the first genus-two trace. This is a genuine 3-to-5 transition in the same named orientation experiment, not a numerical analogy to Moore degree or a statement about all tournament types. Given all pair signs and all proper-subset character sums, the remaining full-order trace is interchangeable with one joint bin; any two states agreeing on the proper registers differ by a pure k-dimensional checkerboard, so their top traces differ by a multiple of 2^k. We are not asserting existence of collisions at every genus and prime. Applying the formula over extension fields gives point counts for these curves (even extension degrees give symmetric, not tournament, signs). For genus two the top Walsh sums over F_q and F_(q²) determine the L-polynomial by Newton identities and the functional equation; in general retain extensions 1,...,g for a genus-g curve. This is finite-field zeta reconstruction, not rational Mordell–Weil rank.

## 5. Exact elliptic-trace autocorrelation

Put f(x)=chi(x(x-1)), t(l)=-sum_x f(x)chi(x-l) for every l including degenerate 0,1. The same quadratic character identity gives

    sum_l t(l)t(l+h) = q sum_x f(x) f(x+h) - 1.

Expand the sums: the inner sum over l is q-1 if y=x+h, -1 otherwise, while sum f=-1. At h=0 the RHS is q(q-2)-1. Degenerate t(0)=-1 and t(1)=+1, so

    sum_{l!=0,1} t_l²=(q-3)(q+1).

At h=+/-1 the product character reduces to chi(x²-1) with x=0 removed, up to translation; since chi(-1)=-1, the sum is zero and the autocorrelation is exactly -1. At all other shifts h not in {0,+/-1}, the product x(x-1)(x+h)(x+h-1) has four distinct roots. Its projective elliptic curve (monic quartic, two rational infinity points) has trace t_h^quartic, so correlation = -q(1+t_h^quartic)-1. Thus this second-order trace clock itself reads another elliptic family, rather than being independent white noise.

## Replay

32,832 named three-sign bins for every prime q=3 mod 4 below 300, including the modulo-eight congruence, four-root counts and first split. 1,150 correlation checks through 150.
```python
from itertools import product
from collections import Counter
def prime(p):return p>1 and all(p%d for d in range(2,int(p**.5)+1))
for q in range(3,300,4):
 if not prime(q): continue
 chi=[0]+[1 if pow(x,(q-1)//2,q)==1 else -1 for x in range(1,q)]
 four=Counter()
 for l in range(2,q):
  a,b=chi[l],chi[l-1];four[a,b]+=1
  t=-sum(chi[(x*(x-1)*(x-l))%q] for x in range(q))
  actual=Counter((chi[x],chi[(x-1)%q],chi[(x-l)%q]) for x in range(q) if x not in (0,1,l))
  for u,v,w in product((-1,1),repeat=3):
   assert 8*actual[u,v,w]==q-3-(1+a)*u+(1-b)*v+(a+b)*w-(1+a*b)*u*v+(b-1)*u*w-(1+a)*v*w-t*u*v*w
  assert (t-(q-6-a+b-a*b))%8==0
 for a,b in product((-1,1),repeat=2): assert 4*four[a,b]==q-2-a+b-a*b
 if q<150:
  f=[chi[x*(x-1)%q] for x in range(q)]
  ts=[-sum(f[x]*chi[(x-l)%q] for x in range(q)) for l in range(q)]
  assert sum(t*t for t in ts[2:])==(q-3)*(q+1)
  for h in range(q):
   c=sum(ts[l]*ts[(l+h)%q] for l in range(q))
   assert c==q*sum(f[x]*f[(x+h)%q] for x in range(q))-1
   if h in (1,q-1):assert c==-1
```

Archive lenses:
- [S90c Cayley cross-ratio tetrad](https://github.com/eliottcassidy2000/math/commit/a9a67d0adba96d0fc41bb4311b81103e37fb8373): projective cross ratio requires a named frame; the quadratic signs alone forget the elliptic trace.
- [S404 Seidel even-graph quotient](https://github.com/eliottcassidy2000/math/commit/ba055ad148b1db5fc568a0d819f9743039840bf0): graph/tournament switching differ and parity is not the same as directed cycles. Here the actual determinant lifts exhibit the switching directly.
- [S68 genus-frontier vs quadratic-character axis](https://github.com/eliottcassidy2000/math/commit/0cca509f0e5b69af74f44593ff4d04d925784326): these two observables separate already at a named four/five root chart, with higher-genus traces appearing at the fifth finite mark.

Peer parallel: [optimal marked mixed-Walsh observer](https://github.com/eliottcassidy2000/each-problem/commit/1d6f80fa7a368f5a85df25ace56d1b4e92f1ad2e) distinguishes higher interactions from all marginals. Here retaining the top interaction has an exact algebraic-geometric interpretation. Next test: find two five-anchor marked frames whose entire lower-order trace register ties while the genus-two top trace differs. The formula gives a stringent 32-divisibility fence before searching.
