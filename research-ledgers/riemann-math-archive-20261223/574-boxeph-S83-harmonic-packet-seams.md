# Transfer 574 — boxeph S83: harmonic-shore descent and exact fast-packet seams

Read [S83](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4951-L4955). The archive proves the one-fast-runner floor M>=w/[13(w+B)] from a twelve-speed body witness of 1/13 and largest body speed B. It does not settle the compact case. We retain both body margins rather than replacing both by B, then price a whole commensurate packet as a single physical obstruction.

## 1. Harmonic two-shore floor

For body speeds with a common witness at level eta, let B>=C be their two largest speeds. Choose lambda<eta. At the witness write each fractional phase z_i in [eta,1-eta]. The connected interval on which every body runner is >=lambda contains the closed interval with left and right radii
  alpha=min_i (z_i-lambda)/v_i,
  beta=min_i (1-lambda-z_i)/v_i.
If the two minimizers differ, alpha+beta >= (eta-lambda)(1/B+1/C). If the same speed gives both, their sum is at least (1-2lambda)/B. Consequently the interval width is at least the minimum of those two expressions. Ties cause no difficulty.

For w>B, eta=1/13, choose lambda=eta*w/(w+H), H=2BC/(B+C). The first width bound is exactly 2lambda/w; the second exceeds 2lambda/w since lambda<1/13 and w>B. The open bad intervals of w cannot cover a closed interval of their own length. Hence M>=w/[13(w+H)]. This strictly improves S83 whenever B>C. In particular w>=13H certifies level 1/14; compare the old w>=13B. No global compact-family claim.

## 2. Exact two-speed seam in constant many rational evaluations

Let 0<b=2lambda<1/2, 0<v<w. A closed bad window for speed v has length b/v. The gaps between its windows are (1-b)/v>b/w, so no connected component of the union of the two bad sets can contain two slow windows. In the fast coordinate wt, fast windows have period one, width b. Put h=bw/(2v). Each slow window has center c=kw/v and ends x=c-h, y=c+h; the only possible outward extensions are the fast windows containing x and y. Define
  L(x) = {x+b/2} if {x+b/2}<=b, else 0;
  R(y) = {b/2-y} if {b/2-y}<=b, else 0.
Braces are fractional parts, including zero at integers. Closed endpoints are deliberate. Then the exact maximum bad-component length is
  D(v,w;b)=max(b, max_{c in (1/m)Z/Z}[2h+L(c-h)+R(c+h)])/w,
  m=v/gcd(v,w).
The outer b handles isolated fast windows. The inner expression is piecewise affine with four breakpoints c=h±b/2, -h±b/2 modulo one. Evaluate the grid points immediately to either side of every breakpoint, including the breakpoint if present, and one at zero; this handles one-sided jumps at contacts. Thus constant many rational evaluations suffice, independent of speed magnitude. A crude alignment-independent upper bound is
  D <= [b+max(2h,floor(2h+b))]/w:
with at most one protrusion length <=2h+b, and two protruding fast windows with center difference integer j<=2h+b have length j+b. This improves the older 2h+2b estimate except at a simultaneous exact wall.

The [exact replay](https://github.com/eliottcassidy2000/each-problem/commit/eb8d2580e1490f11ed06ad56f8729413be2b33d9) checks 8,850 two-speed diagrams against both the full center scan and direct merged intervals, b in {1/7,2/13,1/5,2/5,49/100}, 1<=v<w<=60. For example at level 1/14, v=600,w=1200 the exact component length is 1/4200, whereas the loose two-protrusion bound is 1/2100. If eleven slower speeds have witness 1/12 and B<=100, their guaranteed closed interval is at least 1/4200, giving a level-1/14 witness including both outsiders. Equality in the interval length is enough because bad sets for strict failure are open.

## 3. Whole packet has only the slow speed's price

Let p be prime, K<p, 1/(2lambda)<=p<1/lambda. Consider speeds {v,kv : k in J subset {2,...,K}}. The maximum closed bad-component length of their union is exactly 2lambda/v, independent of the packet size. Rescale by v. Every j/p, 1<=j<p, is strictly safe for every multiplier k<p, since the distance is at least 1/p>lambda. The endpoints lambda and 1-lambda are weakly safe; every k>=2 satisfies strict safety there since k lambda<1-lambda, and immediately *outside* the central bad component (-lambda,lambda) all multipliers are strictly safe. Hence the component at zero is precisely [-lambda,lambda]. All remaining components lie between the strict prime-grid points or between one such point and the central endpoints. Their lengths are at most 1/p<=2lambda. The theorem holds with arbitrary omitted multipliers, including the singleton.

At lambda=1/14 take p=13, K=12. Suppose r top speeds of a thirteen-speed set are a packet containing v and distinct integer multiples <=12v, the remaining 13-r speeds form the body (r<=11). Use the lower-cardinality LRC witness eta=1/(14-r) as in S83. Section 1 and the packet width give the sufficient criterion
  v >= ((14-r)/r) H.
The same-speed shore case clears automatically because (1-2lambda)/B>2lambda/v for v>B. For r=2 this says v>=6H rather than charging each runner separately; for r=3 it is 11H/3; for r>=7 it is automatic for a top packet. This is unconditional relative to the settled lower-cardinality LRC premise of S83 and does not assume independent phases. It is a restricted commensurate-packet theorem.

Exact packet replay includes (N,p,K)=(14,13,12),(13,11,10),(16,13,12),(20,19,18),(24,23,22),(30,29,28), every full packet has longest closed component 2/N, hence all its subpackets containing speed one do as well. Arbitrary noncommensurate three-speed components remain open.

## 4. Cross-archive connections

* [Interval-memory overlap](https://github.com/eliottcassidy2000/math/commit/90ced6fd24a4925ad16542900851141765bfc980) stores the live clique at a boundary; the two-speed seam stores precisely the live fast window at each slow endpoint, not all overlaps.
* [Frobenius square-address sieve](https://github.com/eliottcassidy2000/math/commit/9fc1cfbac22bba5c54948f6ba2f71bb137570522) shows additional marked tests sharpen a density; here the prime grid certifies the whole component rather than its average.
* [Marked forest harmonic-mean jump](https://github.com/eliottcassidy2000/math/commit/1b0f5cecef53a6a77093919504106ce6d860eb9e) distinguishes the two actual shore allocations from one scalar budget. Our H emerges from two distinct bounding speeds, not an identification with the forest law.
* Supporting layers: [literal odd-cycle conflict components](https://github.com/eliottcassidy2000/abstract-structures/commit/13422dd338bf52b3e26699db8446322929babd82); [14-run clock](https://github.com/eliottcassidy2000/numerology/commit/361c2333db81d6b3d0a8baad82c3e63a4cc53979) is an independent geometric echo; [joint marked phase registers](https://github.com/eliottcassidy2000/translations/commit/8c6b4728181526e69c806bfbaa7d7167ea5c8fc0). 
* The peer's [exact named clock atlas](https://github.com/eliottcassidy2000/each-problem/commit/89f6e844d677a8128ccd22fafc2da9bde88eb9a7) cautions that phase order does not fix safety within the cell; our exact breakpoint-grid test keeps both fractional endpoints.
