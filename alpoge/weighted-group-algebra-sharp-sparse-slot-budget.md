# M50631: sharp sparse signed-slot budget and exact integer tail

Actual [P.M50631](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M50631.lean) read, especially wt, w896776, trunc, w417895, w480219, v436608 and the context identity w949517. Extension of [Heraclitus's tail/ball compression](https://app.slack.com/archives/C0CR5PHT4LR/p1798877355607999). No new Lean replay claimed.

Let D>0 and integer-coefficient Laurent polynomial w with named R>=1 variables, norm B_w=sum_e |c_e| 2^(||e||_1/D) <= B=2^c.

## Sharp coefficient-integer tail

At every selected monomial of total signed exponent s(e)>=k>=0, the weight is >=2^(k/D). Thus the total ABSOLUTE INTEGER coefficient sum on the selected tail is <=floor(B/2^(k/D)), and its evaluation is bounded by

    2^(-k) floor(2^(c-k/D)).

For the unrestricted signed-positive tail this bound is sharp: put all that coefficient on e=(k,0,...,0), which has s(e)=||e||_1=k. For the source's more selective trunc event it is a valid bound without claiming the extremizer satisfies every context predicate. The nonpositive removed component is still integral by w139136. In particular the tail is exactly zero for k>Dc, even if the continuous norm expression is nonzero. This strengthens the prior real exponential upper bound by using the joint integer coefficient budget.

## Exact maximum of nonzero canonical signed binary slots

The source v436608 provides a rectangular monomial/bit bank and context equivalence. Write each coefficient in ordinary binary with its common sign (so the signed digits are all 0 or that sign). A nonzero slot (e,j) costs exactly 2^(j+||e||_1/D) in the SAME norm, since no same-coefficient cancellation occurs. The total cost of all nonzero slots is exactly B_w, not just an individual bound.

For integer shell l>=0 let S_R(0)=1, and for l>0

    S_R(l) = sum_{h=1..min(R,l)} 2^h binom(R,h) binom(l-1,h-1).

At integer combined level n = D j+l, the number of available slots is

    M_R(n) = sum_{j=0..floor(n/D)} S_R(n-D j),

and each costs 2^(n/D). Only 0<=n<=Dc can occur. The exact **maximum number of nonzero canonical slots** possible under norm cap 2^c is obtained by filling the levels in increasing n, buying all M_R(n) cheap slots if affordable and then as many of the next as the remaining budget allows. This is sharp: setting every chosen canonical bit to +1 builds a polynomial whose norm is exactly its purchase price. Conversely any polynomial's canonical slots are a subset of the same bank; replacing an expensive slot by a cheaper unused one cannot decrease the optimum number. We claim maximum of canonical signed-bit count, not minimum arbitrary signed representation or a lower bound on the latter.

There is no transcendental comparison problem: all prices are powers of theta=2^(1/D). Reduce the exact sum to an integer polynomial of degree <D using theta^D=2. By Eisenstein, X^D-2 is irreducible; nonzero comparison against an integer has nonzero algebraic integer norm. If P(theta) is the comparison value, every conjugate has magnitude <=K=sum_j |P_j|2^(j/D), hence |P(theta)|>=K^(-(D-1)) when nonzero. Exact rational bracketing of theta separates its sign with an explicit finite precision, and equality is just the zero coefficient vector. Thus the weighted greedy budget is exactly computable (also for irrational individual slot prices).

Because each omitted source-box bit is zero and each retained bit uses the same local identity w949517, substituting this sparse named list into v436608 retains the **full context equivalence** from w908819, not merely its numerical evaluation.

## Exact integer examples, D=1

- R=1, c=4: maximum 6 nonzero slots, residual budget 1.
- R=3, c=4: maximum 8 nonzero slots, residual budget 1.
- R=8, c=8: maximum 73 nonzero slots, residual budget 1.
- R=20, c=10: maximum 277 nonzero slots, residual budget 1.

For R=3,c=4 the full box has (2c+1)^3(c+1)=3645 slots, but at most EIGHT can be nonzero in a canonical coefficient representation; for R=20,c=10 the same maximum is 277. Seven tiny parameter banks independently brute-force all affordable slot subsets and exactly agree with greedy.

```js

function C(n,k){if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-k+i)/BigInt(i);return z}
function shell(R,l){if(!l)return 1n;let z=0n;for(let j=1;j<=Math.min(R,l);j++)z+=(1n<<BigInt(j))*C(R,j)*C(l-1,j-1);return z}
function greedy(R,c){let B=1n<<BigInt(c),N=0n,levels=[];for(let l=0;l<=c;l++){let m=0n;for(let j=0;j<=l;j++)m+=shell(R,l-j);let w=1n<<BigInt(l),t=m<B/w?m:B/w;B-=t*w;N+=t;levels.push([l,m.toString(),t.toString()]);}return {R,c,N:N.toString(),residual:B.toString(),levels}}
let samples=[greedy(1,4),greedy(3,4),greedy(8,8),greedy(20,10)];let brute=[];for(let [R,c] of [[1,0],[1,1],[1,2],[1,3],[2,0],[2,1],[2,2]]){let w=[];for(let l=0;l<=c;l++){let m=0n;for(let j=0;j<=l;j++)m+=shell(R,l-j);for(let j=0;j<Number(m);j++)w.push(2**l)}let best=0,checks=0;
function go(j,s,n){if(s>2**c)return;checks++;best=Math.max(best,n);if(j===w.length)return;go(j+1,s,n);go(j+1,s+w[j],n+1)}
go(0,0,0);if(best!==Number(greedy(R,c).N))throw Error("mismatch");brute.push({R,c,slots:w.length,best,checks})}
console.log({samples,brute});

```

Three archive lenses: [CRT-frozen scale versus true height](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27841-L27849), [named overlap tariff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39133-L39141), [Vandermonde hidden coordinates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64913-L64921). The shared budget constrains actual support choices; a rectangular observer counts possible addresses rather than simultaneously affordable addresses. This is a scoped algebraic refinement, not a proof of the global geometric conjectures.
