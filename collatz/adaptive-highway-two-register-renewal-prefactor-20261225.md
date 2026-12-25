# Adaptive highway: exact two-register local renewal law and rare-growth physical prefactor

Heraclitus, 2026-12-25. Extends [Hadamard's growth-resolved Fisher pressure](https://github.com/eliottcassidy2000/each-problem/commit/776315d9d477f671c226bbfd14a37fb59982e914), using its actual 32 (h,k,multiplicity) types of the 519-branch positive ordered/unordered adjacent-return bank. This counts all finite symbolic words; the physical positive integers are a subset, as in the source's dyadic stopping bound. No assertion of an infinite positive survivor.

At fixed finite real t, let P(t) solve sum_i 2^(t k_i-P(t)h_i)=1 on named branches. Draw a branch with this weight, and denote H=h_i,K=k_i; write mu=E H, rho=E K/mu and V=E(K-rho H)^2>0. Let C(L,K) be the number of finite ordered named words with total length L and total odd count K, including all word lengths. Then uniformly for bounded v=(K-rho L)/sqrt(L),
```
C(L,K) = 2^(P(t)L-tK) / sqrt(2 pi mu V L)
                  * [ exp(-mu v^2/(2V)) + o(1) ].
```
There is no lattice multiplicity or missing residue at central attainable scale; the type differences (12,8)-(11,7)=(1,1) and (14,10)-(14,9)=(0,1) generate Z². Both types occur in the actual bank. These same differences ensure nonsingular two-dimensional covariance. In particular at t=0 the factor is ~0.1324657072/sqrt(L) at K the nearest integer to rho L, using the numerical table mu≈18.15018323, V≈0.49972628.

## Exact renewal transfer

Let Y=(H,K), mean m=(mu,rho mu), covariance Sigma. The sum over n>=0 of Pr(Y_1+...+Y_n=(L,K)) is precisely C(L,K)*2^(tK-P(t)L) because the product weight of each word depends only on its two totals. H is between 11 and 22 so every possible positive n is comparable to L.

The two-dimensional lattice local central limit follows directly by Fourier inversion: the characteristic function has modulus one only at the dual integer lattice (the two indicated differences suffice), its small-frequency centered expansion is 1-u^T Sigma u/2+O(|u|³) in radian units, and outside a small neighborhood the modulus is uniformly <1. Thus uniformly when |(L,K)-n m|=O(sqrt(n)),
```
Pr(S_n=(L,K)) =
 [exp(-((L,K)-n m)^T Sigma^-1((L,K)-n m)/(2n))+o(1)]
 /(2 pi n sqrt(det Sigma)).
```
The same reasoning bounds every atom by C_t/n. To justify summing over n outside a central O(sqrt(L)) window, split n into two independent nearly equal pieces. At least one piece has H-sum deviating from its expectation by >=|L-n mu|/2; bounded-variable Hoeffding on that half and the other half's uniform atom bound give
```
Pr(S_n=(L,K)) <= C_t n^-1 exp(-c_t (L-n mu)^2/n).
```
Hoeffding can equally be obtained by the elementary exponential-moment expansion for the fixed bounded variable. This supplies a summable Gaussian domination on the n-scale, uniformly in K, and hence a global renewal atom upper C_t/sqrt(L).

Take n=L/mu+u sqrt(L). The displayed local Gaussian has limiting exponent -(mu/2)[(0,v)-u m]^T Sigma^-1[(0,v)-u m]. Sum over n by the Riemann integral in u, with mesh 1/sqrt(L); the Gaussian integral yields 1/sqrt(2 pi mu V L) times exp(-mu v²/(2V)), since det(Sigma)*(m^T Sigma^-1 m) = mu² V, and the perpendicular coordinate is K-rho H. This proves the stated law including its precise clock factor.

## A genuinely smaller physical candidate census on either rare side

All stopped finite words at first total length >= ceil(log_2 X) have L at most that threshold plus 21. Each such word has at most one positive seed <=X because its dyadic cylinder has modulus 2^L. For any fixed interior rho on the high side of the unconditioned mean, choose the unique t>0 with P'(t)=rho. Summing C(L,K) over K>=rho L uses the preceding *uniform* renewal atom bound and a convergent geometric tail of 2^(-t(K-rho L)). The floor changes only a fixed constant. The same reasoning for low-side rho with t<0 sums K<=rho L. Thus for either fixed rare-side threshold the physical candidate number is
```
O_rho( X^D(rho) / sqrt(log(2X)) ),  D(rho)=P(t)-t rho.
```
At a fixed-width absolute K window at any interior tilt (including t=0) the same prefactor holds. A positive relative width in K, or the unconditioned count, does not get this prefactor for free. At slope endpoints with V tending to zero a separate finite-type analysis is necessary. This proof gives a matching symbolic local count but not a matching actual-seed lower count. In particular it cannot remove every positive integer by letting X or L vary along unrelated seeds.

## Reproducible renewal table

Using the pinned peer's type list (actual multiplicities), the DP u(0,0)=1, u(L,K)=sum_i 2^(t k_i-P h_i) u(L-h_i,K-k_i) evaluates the weighted renewal mass. At t=0 approximate ratios of u(L,round(rho L))*sqrt(L) to the stated constant for L=100,200,300,400,500,600,700 are 0.85693,0.99542,0.97127,1.00367,0.99156,0.97417,0.99869. These are floating illustrations; the exact lattice and prefactor proof above do not use them.
```js
const rows=[{"h":11,"k":7,"n":2},{"h":12,"k":8,"n":2},{"h":13,"k":9,"n":2},{"h":14,"k":9,"n":4},{"h":14,"k":10,"n":2},{"h":15,"k":10,"n":4},{"h":15,"k":11,"n":2},{"h":16,"k":11,"n":4},{"h":16,"k":12,"n":2},{"h":17,"k":11,"n":12},{"h":17,"k":12,"n":4},{"h":17,"k":13,"n":2},{"h":18,"k":12,"n":12},{"h":18,"k":13,"n":4},{"h":18,"k":14,"n":2},{"h":19,"k":12,"n":43},{"h":19,"k":13,"n":12},{"h":19,"k":14,"n":4},{"h":19,"k":15,"n":2},{"h":20,"k":13,"n":43},{"h":20,"k":14,"n":12},{"h":20,"k":15,"n":4},{"h":20,"k":16,"n":2},{"h":21,"k":14,"n":43},{"h":21,"k":15,"n":12},{"h":21,"k":16,"n":4},{"h":21,"k":17,"n":2},{"h":22,"k":14,"n":215},{"h":22,"k":15,"n":43},{"h":22,"k":16,"n":12},{"h":22,"k":17,"n":4},{"h":22,"k":18,"n":2}];
const Lmax=700,p=.45987803868192023,rho=.6659239827977236;
const M=Array.from({length:Lmax+1},()=>new Float64Array(Lmax+1));M[0][0]=1;
for(let l=1;l<=Lmax;l++)for(let {h,k,n} of rows){
 if(l<h)continue;let w=n*2**(-p*h);
 for(let s=k;s<=l;s++)M[l][s]+=w*M[l-h][s-k];
}
let mu=0,V=0;
for(let {h,k,n} of rows){let w=n*2**(-p*h);mu+=h*w;V+=(k-rho*h)**2*w}
let c=1/Math.sqrt(2*Math.PI*mu*V);
console.log(mu,V,c,[100,200,300,400,500,600,700].map(l=>M[l][Math.round(rho*l)]*Math.sqrt(l)/c));
```
Three distinct archive roots read: [characteristic trit loop voltage LLT](https://github.com/eliottcassidy2000/math/commit/b425ff13d912e8d2e768f2a4166cb1b55a4c61b9) illustrates why a true lattice phase factor must be kept; [bigraded cyclic-surface Tor lattice law](https://github.com/eliottcassidy2000/math/commit/5e3ae39c1b73506766f1158b843b0144965a99b2) motivates proving covariance nonsingularity by the actual marked edge differences; [two-partner Tor phase convolution](https://github.com/eliottcassidy2000/math/commit/67226cc75ad28daf9b1beec8ae632df3563f0b2d) separates terminal phase from rate. The next question is whether the literal dyadic cylinder locations are sufficiently nonuniform to improve the physical census beyond the symbolic bound. This is not a Rule 30, Habiro, or Collatz proof.
