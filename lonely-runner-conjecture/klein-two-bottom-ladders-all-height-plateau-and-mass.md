# Two bottom ladders: all-height plateau and exact high-clearance measure

> **S323b historical update (transfer 548):** [the guard-patched recertification](https://github.com/eliottcassidy2000/math/commit/123b6778cf91a1f0c6a5fecdd3ba924ad276955b) restored the archive's affected THM-1290 and S321/S322 bounded census results; the old unsound run statistics remain superseded. We verified the archived reported totals (not independently replayed 275.7 billion nodes). The mac-mini S54 flag was still open in that source. See [new three-residue ladder theorem and recertification ledger](https://github.com/eliottcassidy2000/each-problem/commit/2330ed2c131f65257b0f8ae1e1a8d5da8eb437a6). The separately refuted fixed-5 all-order extrapolation remains corrected.
> **Later archive audit (transfer 546):** [S322 MISTAKE-194](https://github.com/eliottcassidy2000/math/commit/1738e5b784f869e48a71f50eec10673545cf06b1) invalidated the old bounded-height THM-1290 mask-pruning exhaustiveness until recertified. The independently proved exact ladder/measure results below are unaffected. The [all-order least-missing-prime theorem](https://github.com/eliottcassidy2000/each-problem/commit/f067d5b5f29c2feed653ec98f471ea2eaadaab50) now generalizes L1 and corrects the predicted universal active leg 5 starting at N=31.

Source [Klein S321 actual code and reflection](https://github.com/eliottcassidy2000/math/commit/4d353691f6ac738ac16b7f89d0242c192c3ff314) and [interim completed height-45 letter](https://github.com/eliottcassidy2000/math/commit/ebe13e56c5829632a1f67c895ac75e1a17f4ff4e). The source tested the 12m plateau law on 18 cards and the 13s ladder through s=6. Its bounded-height eight-family classification is not rerun here. The following extends the named ladder claims to all heights; it does not establish that every low-spectrum configuration lies on these ladders.

Write M(V)=max_t min_{v in V}||vt||. Let B1={1,...,11,13}, B2={1,...,9,11,13,20}, L_i(m)=B_i union {12m}, K_n(s)={1,...,n-1,ns}. All parameters positive integers (n>=3). Then:

- M(L_1(m))=max(1/14,m/(12m+5)), and M(L_2(m))=max(2/27,m/(12m+5)), **for every m**.
- Above their plateaus, both L families have precisely two maximizing times mod 1: (5m+2)/(12m+5) and (7m+3)/(12m+5).
- M(K_n(s))=s/(ns+1) for every n>=3,s>=1 (the Kravitz form). For s>=2, precisely two maximizing times are s/(ns+1) and 1-s/(ns+1); for s=1 the maximizers are reduced a/(n+1) with gcd(a,n+1)=1.
- The entire strict high-clearance measure of K_n(s), not just its maximum, has an exact totient-weighted formula below.

## Finite base certificate for the all-height plateaus

For B1 at threshold c=1/14, the strict superlevel intervals in (0,1) are exactly:
(15/182,13/154), (29/70,41/98), (57/98,41/70), (141/154,167/182).
For B2 at c=2/27 they are:
(29/351,25/297), (56/135,79/189), (110/189,79/135), (272/297,322/351).

Here is an exact replay method for both finite tables; no far parameter appears in it. For c=a/b put D=lcm of b v over all v in B. For each v and j=0,...,v-1 add +1 at (jb+a) D/(bv), -1 at ((j+1)b-a) D/(bv). Sort physical endpoints, accumulate the signed changes, and keep open intervals with active count |B|. The following JS was used with exact BigInts (the tables above are the actual outputs):
```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function reduce(a,b){let g=gcd(a,b);return (a/g)+"/"+(b/g)}
function intervals(B,a,b){
 let D=b;for(let v of B){let z=BigInt(v)*b;D=D/gcd(D,z)*z}
 let ev=new Map([[0n,0],[D,0]]);
 const put=(x,d)=>ev.set(x,(ev.get(x)||0)+d);
 for(let v of B){let u=D/(BigInt(v)*b);for(let j=0;j<v;j++){
  put((BigInt(j)*b+a)*u,1);
  put((BigInt(j+1)*b-a)*u,-1);
 }}
 let active=0,last=0n,out=[];
 for(const [t,d] of [...ev].sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0)){
  if(active===B.length&&t>last)out.push([reduce(last,D),reduce(t,D)]);
  active+=d;last=t;
 }return out
}
```
In each row the peak centers are 1/12,5/12,7/12,11/12, and the left/right slopes are (13,11),(5,7),(7,5),(11,13). To verify the shape rather than just the support, observe at each center the base minimum is exactly 1/12, since the base omits multiples of12 and includes units. The marked left/right speeds realizing the affine upper bounds have those exact slopes. Inside a strict superlevel component every fractional phase stays in one safe interval (c,1-c), so each distance is concave and their minimum is concave. At the endpoints the value is c by continuity; the chords to the center agree with the marked affine upper bounds. Thus these are literal piecewise linear tents, not an extrapolation from sample peaks.

For t=r/12+delta within such a component, min_B||vt||<=1/12-5|delta|. The external speed satisfies ||12m t||<=12m|delta|. Their minimum is at most m/(12m+5); outside the components the base is <=c. Whenever this upper bound exceeds c, choose delta=-1/[12(12m+5)] at center 5/12 (or its reflection at 7/12). This is in that tent; the base equals m/(12m+5) and the new distance is exactly that value (<1/2). Equality requires the slope 5, hence just those two times. The plateau exceptions are finite: B1 m=1,2, B2 m=1,2,3. Direct rational checks at t=1/14 for B1 and t=8/27 for B2 give the lower bound c for every listed m. An exact endpoint enumeration also gives the full sets of plateau maximizers (neither ladder has a strict superlevel point at these m): B1 all six reduced residues with denominator14, and B2 {8/27,19/27}, the same for all plateau m. The absence of positive-length plateau superlevels plus the finite endpoints certifies these counts.

## Entire K ladder and high-clearance mass

Take the Farey sequence of order n-1. For adjacent endpoints a/b<c/d, there is determinant bc-ad=1 and b+d>=n. Throughout the gap, the minimum of ||v t|| for v=1,...,n-1 equals min(bt-a,c-dt). To see the lower inequality, express any integer pair (p,q), 1<=q<=n-1, in the unimodular endpoint basis. Both coefficients cannot be positive (then q>=b+d), nor both nonpositive. In the two remaining cases the signed error q t-p or its negative is a nonnegative integer combination of bt-a and c-dt, with at least one positive coefficient. The reverse inequality follows from using the endpoint denominators. Thus the tent peaks at the mediant, height 1/(b+d).

For clearance strictly above 1/(n+1), only b+d=n contributes. Each such gap is centered at a reduced residue r/n, and left/right slopes are b,d=n-b. The appended ns speed is zero at the center and its distance at signed offset delta is <=ns|delta|. The base is <=1/n-|delta|, so max min <=s/(ns+1). Equality requires the side slope 1, hence center 1/n or (n-1)/n. At t=s/(ns+1) all v=1,...,n-1 stay at least t away from integers, and ns t=s-t has distance t. This proves the maximum and uniqueness up to reflection for s>=2. For s=1 the n+1 points 0,t,...,nt must pack uniformly at maximum 1/(n+1); their step is a generator and all reduced residues give equality.

For lambda in [1/(n+1),1/n] define F_lambda(x)=floor(x)(1-2lambda)+max(0,min({x}-lambda,1-2lambda)) for x>=0. This is the ordinary measure of u in [0,x] with ||u||>lambda. At a tent of denominator n the left/right widths are (1/n-lambda)/b and (1/n-lambda)/d. There is exactly one oriented Farey gap for each b in [1,n-1] coprime to n, because bc-ad=1 and d=n-b determine the neighboring fractions with endpoints in [0,1]. Each denominator occurs once on either side. Change variables u=ns|delta| on each half. Consecutive Farey pairs with b+d=n+1 can add isolated boundary points but no strict mass at lambda=1/(n+1). Hence the entire strict good-time mass is exactly
```
mu(n,s,lambda)= (2/(ns)) sum_{1<=b<n,gcd(b,n)=1}
                   F_lambda(ns(1/n-lambda)/b).
```
At lambda=1/(n+1), s<=n, each argument is s/((n+1)b)<=1-lambda, so this reduces to
mu=2/[ns(n+1)] * sum_{b<s,gcd(b,n)=1} (s/b-1).
In particular s=2 gives exactly 1/[n(n+1)], a second-rung mass law for the special K_n(s) family, not the same as the second-rung primitive AP problem. As s→infinity the limit is
2(n-1)/(n(n+1)^2) sum_{b<n,gcd(b,n)=1} 1/b.
The error is O_n(1/s), directly from the bounded periodic remainder of F.

Independent exact replay: 1,440 cards n=3..18, s=1..30, and lambda=1/(n+1), the midpoint of 1/(n+1) and 1/n, and s/(ns+1). Direct endpoint-intersection measurement (same integer event sweep as above, all n speeds) agrees with the independent F formula on all cards; 912 positive. For n=13 at lambda=1/14, s=1..7 masses are 0, 1/182, 5/546, 1/84, 11/780, 29/1820, 223/12740. At s=13 and 30 they are 785633/32792760 and 69389/2522520.

## Numerology of the actual ladder intersection

For nonplateau rungs, equality m/(12m+5)=s/(13s+1) means m(s+1)=5s, so s+1 divides 5. The unique positive solution is m=s=4, and the common clearance is 4/53. This is not a coincidence: for the broader formal pair m/(p m+r) and s/((p+1)s+1), every positive intersection corresponds precisely to a divisor s+1>1 of r. Thus the overlap count is tau(r)-1. In our proved ladders there are three shared values after including the plateau intersections 1/14 (K1 with L1 m1,2) and 2/27 (K2 with L2 m1,2,3). The only nonplateau K overlap is 4/53 (three distinct boards); at L1/L2 m=5, 1/13 is attained but no finite K rung equals its asymptote 1/13. At 4/53 the maximizing times differ: L has 22/53,31/53, whereas K has 4/53,49/53. Distinct phase witnesses survive a common clearance.

Other exact echoes: the K2 safe mass 1/182=1/(13*14) and K3 mass 5/546; 3/41 and 3/40 are distinct neighboring ladder values. The numeral 5 in the intersection counts divisors of the difference leg, not Fermat primes; neither this nor the cutoff implies any global Fermat, LRC or Collatz conjecture.

The [peer's AP gap theorem](https://github.com/eliottcassidy2000/each-problem/commit/06c3d290dee108694e4ad9ba77c0d25af59d593f) has a different excluded-first-board optimum (3/49 at 13-term AP) and does not subsume the punctured-plus-far ladders. The finite physical interval chart makes the present all-height plateau proof elementary.
