# Fixed-displacement synchronized pairs: a return-chain Foster proof and sharp deadline order

2026-12-26. Continues the supplied Le–Nguyen–Nguyen–Duong paper (23 Dec 2026), the [exact displacement autocorrelation](https://github.com/eliottcassidy2000/each-problem/commit/c734e146020302ff8233c9d9fb9841e3a3adb275), [Hadamard's affine fork-time skeleton](https://app.slack.com/archives/C0CR5PHT4LR/p1798273445868779), [Euler's physical excursion tail](https://app.slack.com/archives/C0CR5PHT4LR/p1798273479364659) and [Euler's stopped offset moment](https://app.slack.com/archives/C0CR5PHT4LR/p1798273531543409). The new ingredients are an actual decreasing-offset path from every positive offset, a logarithmic Foster occupation bound, and a full synchronization deadline bound. No global Collatz conclusion.

## Theorem

Let T(x)=(3x+1)/2 for odd x, x/2 for even x on Z_2, and choose Haar x. Fix a nonzero ordinary integer d, start x,x+d. Let tau be the first time both sites AND cumulative odd counts agree. There is an absolute C such that for integer n>=1,

  2 binom(2q,q)/4^q <= Pr(tau>n) <= min(1,C[log(2+|d|)/sqrt(n)+log^2(2+|d|)/n]), q=floor(n/2)+1.

In particular tau is finite almost surely for each fixed d, and its tail is Theta_d(n^-1/2). The expectation is infinite. The upper bound is uniform in d. This is conditioned on a specified displacement, not on the actual population of a large-deadline exceptional set in the supplied paper.

## 1. Physical chain and the excursion tail

At every step maintain y=3^j x+b, swapping legs when needed to ensure j>=0. At a zero-count state orient so b=d>=0. Conditional on the entire finite parity history, the current x is Haar: restriction to a parity cylinder followed by its affine update is a bijection to Z_2, and choosing the other leg is an affine 2-adic unit transformation. Thus e=parity(x) is a fresh fair bit even at stopping times. f=parity(y)=e XOR (b mod2), and before swapping

  j'=j+f-e;   b'=(3^f b+f-3^j' e)/2.

As long as j>=1 this b is an integer and both legs stay canonically ordered by slope. At j=0 an odd offset yields a departure to j=1: for e=0, b=(3d+1)/2; for e=1, swap and b=(1-3d)/2. For nonzero even d, successive common steps last exactly v2(d) steps, and multiply d by the independent factors 3^e/2. The count gap moves only at forks (opposite parity); conditional on the preceding common-run history, each fork direction is fair. At j>=1, if a=v2(3^j-1), the probability of at least t common steps is the probability of (3^j-1)x=-b mod2^t, hence <=min(1,2^(a-t)). The mean cost of a visit to j is at most a+2. The fork skeleton is simple symmetric walk started at 1 until 0. Stop at {0,H}; probability of H first is 1/H and expected visits to j in 1..H-1 equals 2(H-j)/H. Because a=1 for odd j and a=2+v2(j) for even j, sum(a+2) <=5H. The stopped physical time has mean <=10H, so Pr(T_return>t)<=1/H+10H/t=O(t^-1/2), uniformly in entering b. Conversely physical time dominates fork time. These arguments are the peers' excursion results, repeated to make the dependence explicit.

## 2. Return moment, including the common prefix

For positions j>=1 until the return define r=b/3^j. Then r'=(3^e r+f*3^(-j')-e)/2. Thus |r'|<=A|r|+1/2, A=3^e/2. For 0<s<1 write gamma_s=E A^s=(1+3^s)/2^(1+s)<1 (strict concavity, since E A=1). Dominate by M_t|r_0|+Z_t, M_t=product A_i, Z_t=A_t Z_(t-1)+1/2 from 0. For s<1, E Z_t^s<=2^-s/(1-gamma_s). At the first return T>=1, the nonnegative supermartingale M_t^s gives E M_T^s<=gamma_s by optional stopping (truncate T after the first step and use Fatou). Choose beta=1/8, alpha=1/2. The preceding excursion estimate plus a union bound gives

  Pr(Z_T>R)<=C h^-1/2 + h C_alpha R^-alpha.

Choose h=ceil(R^(2 alpha/3)) for R>=1. Integrating the tail gives a uniform E Z_T^beta<=K, since beta<alpha/3. In particular E|r_T|^beta<=gamma_beta |r_0|^beta+K. At j=0, let D be the positive odd offset after the v2(d) common steps. E D^beta=gamma_beta^v2(d) d^beta<=d^beta. The first fork gives |r_0|<=D/2+1/6. Hence the absolute offset X_k at successive complete returns to j=0 (0 absorbing) satisfies

  E[V(X_(k+1)) | X_k=d] <= a V(d)+B,   V(d)=d^beta,
  a=gamma_beta*2^-beta<1, B=K+gamma_beta 6^-beta.

This drift is uniform in d. No conditional expectation at the terminal parity was substituted for an independent bit.

## 3. Every state can really descend

From d>0 prescribe even common steps until its odd part u. At that fork take (e,f)=(0,1): b=(3u+1)/2>0 at j=1. While b is even use (0,0) to halve it. At odd b take (1,0), giving a complete return with d_new=(oddpart((3u+1)/2)-1)/2. This is nonnegative and <=(3u-1)/4<d. Every prescribed finite word has positive probability 2^(-length), since the single-leg parity cylinder is Haar. Repeat; this reaches 0 in finitely many excursions. In particular from any fixed finite set of offsets there are B0 finite rounds and a uniform probability delta>0 of absorption within B0 rounds. This is a literal physical path, not a claim that random offsets always decrease.

## 4. Logarithmic occupation until absorption

Let L(v)=ln(e^2+v), J(v)=L(v)^2. Both are increasing and concave on v>=0. Thus by Jensen, E L(V_next)<=L(aV+B), E J(V_next)<=J(aV+B). Choose finite R large enough that e^2+a v+B <= a' (e^2+v) for v>=R, where a<a'<1. With c=-ln a'>0, the first drift is at most -c; the second is at most -c L(v) after enlarging R. The finite set S={d: V(d)<R} includes 0. Stopping outside S and summing these drift inequalities shows that the expected number of cycles to S is O(L(V(d))) and the expected sum of L(V(X_k)) before entry is O(J(V(d))). This uses bounded stopping times first, then monotone convergence of nonnegative costs.

At S, try B0 rounds of the literal descent with probability at least delta. If absorption has not occurred, wait for the next return to S. Starting in finite S, across B0 rounds the linear moment drift gives a uniform expectation of V and hence of L,J by concavity. The unconditional expected cost of a failed attempt followed by its wait is therefore bounded independently of the state in S. The conditional probability of requiring another attempt is at most 1-delta, so summing these episode costs proves, for N the number of excursions before absorption,

  E N <= C_1 log(2+d),
  E sum_{k<N} log(2+X_k) <= C_2 log^2(2+d).

In particular absorption is almost sure. The argument does not need to know the size of the finite set explicitly.

## 5. Complete physical deadline

Each excursion has one departure step and v2(X_k) common pre-fork steps, followed by a random physical return duration R_k with conditional Pr(R_k>t)<=C t^-1/2 uniformly. Consequently E[min(R_k,n)|history]<=C' sqrt(n). For k<N the event that this excursion is needed is measurable before its start. The union bound gives Pr(any R_k>n)<=C E N/sqrt(n), and Markov on the sum of the truncated durations gives the same order. The expected total pre-fork waiting plus departures is O(E sum log(2+X_k))=O(log^2(2+d)). Another Markov inequality proves the stated upper tail, with harmless constants splitting n between these costs.

## 6. Exact universal lower tail (and why finite mean is impossible)

At each departure with positive odd D, the branch e=1 has b=(1-3D)/2<0. During j>=1, b<0 remains strictly negative under every allowed transition: common even divides by 2, common odd gives (3b+1-3^j)/2, up gives (3b+1)/2, down gives (b-3^(j-1))/2. Thus that entire excursion cannot synchronize even at its return. Its fair initial sign coin is independent of the later fair fork increments. Until the first positive-branch excursion returns, the true process cannot absorb. Independent excursions counted in fork time have first-return PGF R(z)=1-sqrt(1-z^2), by the standard simple random walk first-return renewal identity. The number through the first positive sign is geometric(1/2), independent of these fork-time lengths; it has total PGF G=R/(2-R). The survival generating function is
  (1-G)/(1-z)=2[sqrt((1+z)/(1-z))-(1+z)]/z^2.
Its nth coefficient is 2 binom(2q,q)/4^q with q=floor(n/2)+1. Physical time is no shorter than fork time. This proves the lower bound, asymptotic to 2 sqrt(2/(pi n)), even for d=1. This argument concerns equal-count synchronization, not arbitrary unequal-count integer joins.

## 7. Consequence for ordinary sampling, and its scope

For fixed n and d, the event is determined by x mod 2^n. Among x in [1,X], its frequency differs from the Haar probability by at most 2^n/X. Taking n=floor((log_2 X)/2) proves that uniformly for 1<=d<=exp(o(sqrt(log X))), the proportion of pairs x,x+d not yet synchronized by that deadline tends to zero. For fixed d the error is O_d(1/sqrt(log X)). More precisely the bound is O(log(2+d)/sqrt(log X)+log^2(2+d)/log X+X^-1/2). This does not assert that every x works, nor that a sparse exceptional set cannot separate distinct exact basins. It does not settle the supplied paper's general arbitrary-deadline population bound or unrestricted Collatz.

## Replay

Direct parity-cylinder replay for d=1..32, x=0..8191, n<=13 checked the universal lower tail on all 262144 input pairs (each prefix included); explicit descending words were realized as actual integer parity cylinders for d=1..100000, maximum word length 19 and maximum new/old offset 0.7499974999749998. These are supplemental checks of the algebra, not the basis of the asymptotic theorem.

```js
function T(x){return x%2?(3*x+1)/2:x/2}
for(let d=1;d<=100000;d++){
 let q=d,w=[];while(q%2===0){q/=2;w.push(0)}
 let b=(3*q+1)/2;w.push(0);
 while(b%2===0){b/=2;w.push(0)}w.push(1)
 let x=0,M=1;
 for(let i=0;i<w.length;i++){let z=x;for(let k=0;k<i;k++)z=T(z);
  if(z%2!==w[i])x+=M;M*=2}
 let a=x,c=x+d,j=0;
 for(const e of w){j+=c%2-a%2;a=T(a);c=T(c)}
 if(j!==0||c-a!==(b-1)/2||c-a>=d)throw Error(d)
}
```

Archive lenses (structural, not implications): [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [first termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c). In particular these distinguish the return event, the physical deadline, and the named mark retained at that event.
