# All-precision pointwise prime-power section filtration

Source [all-period prime-square filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md). Generalize from mod p² to mod p^e for every e>=2, independently of the representative section. This counts a pointwise all-residue alphabet, not arbitrary polynomial values or arbitrary subsets.

Let A be a section F_p→Z/p^e sending zero to zero. Let f:Z→A satisfy f(0)=0 and Delta^(d+1)f=0. For a power P=p^k (k>=1), put N=P/p and phi=P-N. Define the onset threshold
 tau_e(P)=P+(e-2)phi, saturation sigma_e(P)=P+(e-1)phi.
Write n=d+1. Choose the largest P>=p with tau_e(P)<=n, or P=1 if none. Then the exact count is
  1 if P=1,
  p^[min(P,n-(e-1)phi)-1] otherwise.
All solutions have period dividing P. Fresh exact period P first appears at degree tau_e(P), and the full P-period alphabet saturates at degree sigma_e(P)-1. For e=2 this is precisely the source result.

**1. A group-ring leading term.** On a P-periodic word, Delta acts as X=T-1 in the group ring Z_p[X]/((1+X)^P-1). For 0<j<P, v_p(binom(P,j))=k-v_p(j) by Lucas on binom(P-1,j-1). Use the reduction rule
 X^P = -sum_(j=1)^(P-1) binom(P,j) X^j.
Assign a monomial c X^i weight i+phi v_p(c). Every reduction preserves or increases weight; precisely the term j=N preserves it. Indeed multiples j of N have valuation one and weight phi+j>=P with equality only j=N. If j is not a multiple of N, valuation>=2, hence weight>=2phi+1>P (including p=2; if N=1 there are no such j). The j=N coefficient is p times a p-adic unit. When reducing X^n of exponent n>=P, the unique weight-preserving path repeatedly subtracts phi from the exponent and inserts a factor p times a unit until the exponent is <P; all other reduction paths have strictly greater weight. This algorithm terminates since each replacement decreases the exponent. Combining terms cannot reduce weight or cancel the unique minimal-weight coefficient.

For tau_e(P)<=n<sigma_e(P), any reduced term with exponent <P has valuation at least e-1: from i+phi v>=n and i<=P-1, v>=ceil((n-(P-1))/phi)>=e-1. The preserving path has exactly e-1 steps and final exponent s=n-(e-1)phi (N<=s<P); every other surviving mod p^e term has larger exponent. Thus
 X^n = p^(e-1) X^s U(X) mod p^e,
 where U(0) is a unit mod p. For n>=sigma_e(P), the weight estimate instead forces v>=e for every term, so X^n=0. This proves both the top-band leading term and the saturation index.

**2. Descent to the true period and exact kernel.** A finite-difference polynomial of degree d has a p-power period: for instance choose P=p^a with a>=e+floor(log_p d) for d>=1, using Newton expansion and binomial translation. The case d=0 is constant and anchored zero. For an oversized period P with n<tau_e(P), the condition Delta^n f=0 implies Delta^tau_e(P)f=0. Part 1 at the onset gives on reduction modulo p
 X^N U(X) fbar=0.
On the p-power cyclic word over F_p, X is nilpotent, U is invertible, and X^N=T^N-1, so fbar has period N. Since values of f lie in a section, the whole word has period N. Descend until P=1 or tau_e(P)<=n. For such a P in the top band, Part 1 says the exact criterion is X^s fbar=0. This nilpotent cyclic shift has one Jordan block (regular module F_p[X]/X^P), so its kernel dimension is s; at saturation it is P. The anchored zero restricts one independent coordinate, since the constant vectors belong to these nonempty kernels. Each reduced word lifts uniquely into A, and the same operator identity proves every lift qualifies, completing the formula. At onset n=tau_e(P), s=N and the whole kernel consists of lower-period words. At the next n the rank grows by one and exact period P occurs. The next period's onset is strictly later than saturation, so the formula covers the intervening plateau.

Examples: e=3, p=2, P=8, fresh degree12, saturation degree15; e=4, P=8, fresh16, saturation19. e=3,p=3,P=9, fresh15,saturation20; e=4 fresh21,saturation26. e=3,p=5,P=5,fresh9,saturation12. Exact enumeration of canonical and alternative sections verified all these strata (two binary 128-word banks, four ternary 6561-word banks and a 625-word quintic bank). These are controls; the group-ring proof is all-prime/all-e.

Reproduction (small parameter checks):
```javascript
function check(p,e,P,A){
 let mod=p**e,tot=p**(P-1),hist=new Map();
 for(let i=0;i<tot;i++){let x=i,v=[0];for(let j=1;j<P;j++){v.push(A[x%p]);x=Math.floor(x/p)}let n=0;while(v.some(Boolean)){v=v.map((a,j)=>(v[(j+1)%P]-a+mod)%mod);n++}let d=Math.max(0,n-1);hist.set(d,(hist.get(d)||0)+1)}
 let cum=0;for(let d=0;d<=P+(e-1)*(P-P/p);d++){cum+=hist.get(d)||0;let T=1;while(T*p<=P&&T*p+(e-2)*(T*p-T)<=d+1)T*=p;let expect=T===1?1:p**(Math.min(T,d+1-(e-1)*(T-T/p))-1);if(cum!==expect)throw Error([p,e,P,d,cum,expect])}
}
for(let [p,e,P] of [[2,3,8],[2,4,8],[3,3,9],[3,4,9],[5,3,5]]){check(p,e,P,Array.from({length:p},(_,i)=>i));if(p===3)check(p,e,P,[0,1+p,2+2*p])}
```

Three archive joins: [Lucas/Catalan residues](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8) give the valuation slope; [997 fresh digit](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271) separates denominator depth from period depth; [period-four guard carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2) keeps the actual orbit. Ramanujan and Lagrange's [prefix entropy work](https://github.com/eliottcassidy2000/math/blob/5b96e7c1fd7944cf4e8091a75a8b76bef81087b5/research/ramanujan-collatz-prefix-excess-joint-entropy-sharp-carrier.md) likewise distinguishes one-residue-per-section from hidden source-bit growth. Here the lower-precision quotient controls the entire high-precision word only because a unique lift was assumed. No conclusion on pi digit distribution or native Collatz follows.
