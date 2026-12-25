# Noncoprime periodic exchanges: primitive denominator survival and a positive-cycle exclusion

2026-12-25. Extends [Lagrange's exact pairwise-coprime periodic exchange denominator](https://github.com/eliottcassidy2000/math/commit/8d7b8cb816af648f3a61bdd13d4eadb5da598590), following the Plasma cycle chapter. This rules out a whole structured family of positive *integer* cycles, without ruling out unrelated words or divergent trajectories.

## Statement

Let W be a binary word of length L and odd weight H>=1 with X=2^L>Y=3^H and F=X-Y. Here 1 denotes shortcut odd step (3x+1)/2 and 0 denotes x/2. Choose finitely many disjoint adjacent unequal-bit exchanges within W. For each i let t_i>=2 be a period, with arbitrary phase a_i in {0,...,t_i-1}; in copy j of W perform exchange i iff j=a_i mod t_i. Denote the exchanged numerator by C+c_i at that site; each c_i is a signed monomial in 2 and 3. Put R=lcm(t_i). Unlike the earlier exact-product theorem, periods need not be coprime.

For every period t maximal under divisibility that occurs at exactly one marked exchange, **every primitive prime power of X^t-Y^t survives in full in the reduced denominator of the fixed point of the R-block word**. In particular if at least one maximal period occurs only once (for instance all t_i are distinct), the resulting periodic word cannot describe an ordinary positive integer Collatz cycle.

Here primitive means p divides D_t=X^t-Y^t but none of D_1,...,D_(t-1), equivalently ord_p(X/Y)=t. The prime-power factor retained is p^{v_p(D_t)}, not just the prime p. Bang–Zsigmondy ([original 1892 article](https://doi.org/10.1007/BF01692444)) ensures a primitive prime for every t>=2 here: X is even, Y odd and at least 3, so X+Y is not a power of 2 and the exceptional pair (2,1) is absent.

## Exact algebra

Write T_W(x)=(Yx+C)/X. Swaps preserve weight and length, and their effects add because their two-position intervals are disjoint. In the time-ordered concatenation the numerator is the weighted sum
    sum_{j=0}^{R-1} (C+sum_i c_i 1[j=a_i mod t_i]) X^j Y^(R-1-j).
Dividing by X^R-Y^R yields the return point
    x = C/F + sum_i c_i X^{a_i} Y^{t_i-1-a_i}/D_{t_i}.
This is valid without any relative primality or phase restriction. It also permits a compressed exact computation: D=lcm_i D_{t_i} (F divides every D_t) and
    A = C(D/F) + sum_i c_i X^{a_i}Y^{t_i-1-a_i}(D/D_{t_i}),
    q=D/gcd(D,A).
One does not need to materialize the whole R-copy word.

If p is primitive for a maximal unique t, then p does not divide F or any D_{t_j} with j!=i, because t divides t_j iff p divides D_{t_j}. Its own numerator is a p-unit (p is coprime to six). Therefore this unique summand has p-adic valuation -v_p(D_t)<0, while every other summand is p-integral. The valuation of the total is exactly that of the unique lowest one. This proves the stated full-power survival. More generally at *any* prime p, a unique largest positive denominator valuation among the summands whose numerators are units is uncancellable provided every other summand, including C/F, has strictly higher valuation. A tie must be tested by the actual normalized residue sum; the abstract period list alone will not settle it. Repeated maximal clocks are therefore the first possible place for cancellation in this structured construction.

## Quantitative primitive denominator

Write Phi_t(X,Y)=prod_{zeta primitive t-th root}(X-Y*zeta). The product of full primitive prime powers of D_t equals Phi_t(X,Y) after deleting at most one nonprimitive prime to the first power. Here is a direct valuation verification. For p dividing D_t, p is odd and coprime to X,Y. Put d=ord_p(X/Y). If d=t then the primitive valuation survives in Phi_t. If d<t, use the formula Phi_t=prod_{r|t}D_r^{mu(t/r)} and LTE v_p(D_{de})=v_p(D_d)+v_p(e). With s=t/d>1 the valuation is sum_{e|s}mu(s/e)v_p(e), which is 1 when s is a positive power of p and zero otherwise. Since d divides p-1, this nonprimitive p must be the largest prime factor of t, hence is unique. This proves in particular
    P_t >= Phi_t(X,Y)/t >= F^{phi(t)}/t,
where P_t denotes the product of full primitive powers (it is nontrivial by Zsigmondy) and the second inequality is the elementary complex triangle inequality on each factor.

For different maximal unique t the primitive factors are disjoint, because a given prime has one multiplicative order. Hence the reduced denominator satisfies
    q >= prod_{t maximal unique}(F^{phi(t)}/t).
When F is exponentially large in L and the periods are distinct primes plus one power of 2 (Lagrange's economical critical construction), this is of the same order on the logarithmic scale as L sum t_i, complementing the earlier upper construction bound for those families. Large common lifted periods cannot magically cancel a private primitive factor. This does not assert that any lower bound on q in the unrestricted critical-word language is true.

## Replay

The direct word numerator and compressed rational point agreed in 6,400 tests: all length 4..8 positive-slope-deficit base words, each pair of disjoint unequal-bit swap sites, periods (2,4),(3,6),(4,6),(4,8),(6,9), with phases equal to the site index modulo its period. Every maximal primitive full-power bank divided the reduced denominator. The code strips all prime factors shared with D_d for proper divisors d of t, so no factoring or primality assumptions are made in the replay.

```js
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function affine(bits){let A=1n,N=0n,D=1n;for(let b of bits){if(b){A*=3n;N=3n*N+D}D*=2n}return [A,N,D]}
let checks=0;
for(let L=4;L<=8;L++)for(let mask=0;mask<1<<L;mask++){
 let w=Array.from({length:L},(_,i)=>mask>>i&1),[Y,C,X]=affine(w);
 if(X<=Y||Y===1n)continue;
 for(let i=0;i+1<L;i++)if(w[i]!==w[i+1])
 for(let j=i+2;j+1<L;j++)if(w[j]!==w[j+1])
 for(let [a,b] of [[2,4],[3,6],[4,6],[4,8],[6,9]]){
  let u=[...w],v=[...w];[u[i],u[i+1]]=[u[i+1],u[i]];[v[j],v[j+1]]=[v[j+1],v[j]];
  let c1=affine(u)[1]-C,c2=affine(v)[1]-C,ta=BigInt(a),tb=BigInt(b),R=Number(lcm(ta,tb)),phase1=BigInt(i%a),phase2=BigInt(j%b),D1=X**ta-Y**ta,D2=X**tb-Y**tb,F=X-Y,D=lcm(D1,D2);
  let N=C*(D/F)+c1*X**phase1*Y**(ta-1n-phase1)*(D/D1)+c2*X**phase2*Y**(tb-1n-phase2)*(D/D2),q=D/gcd(D,N),word=[];
  for(let r=0;r<R;r++){let s=[...w];if(r%a===Number(phase1))[s[i],s[i+1]]=[s[i+1],s[i]];if(r%b===Number(phase2))[s[j],s[j+1]]=[s[j+1],s[j]];word.push(...s)}
  let [AA,NN,DD]=affine(word);if(N*(DD-AA)!==NN*D)throw Error("frac");
  for(let t of [a,b].filter(t=>![a,b].some(z=>z!==t&&z%t===0))){
   let T=BigInt(t),P=X**T-Y**T;
   for(let d=1;d<t;d++)if(t%d===0){let z=X**BigInt(d)-Y**BigInt(d),g;while((g=gcd(P,z))>1n)P/=g}
   if(P<=1n||q%P)throw Error("primitive");
  }checks++;
 }
}console.log({checks});
```

Three cross-archive roots: [literal coupled CRT section boxes](https://github.com/eliottcassidy2000/each-problem/commit/9d30ed4dbb49a5decd23aca9641d97956e64c5df) motivate preserving shared primes rather than assuming independence; [Paley span and named conductor](https://github.com/eliottcassidy2000/each-problem/commit/a8e813874d76c34c92a66d29f92c1cfb1ac47d88) separates an actual primitive order from a coarse multiplication label; [minimal polynomial period versus finite word](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) tracks separate arithmetic clocks. Next target: multiple exchange sites sharing each maximal period, where primitive factors can interact and one must compare the signed phase polynomial against the exact cyclotomic factor. No unrestricted Collatz proof follows.
