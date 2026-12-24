# Stable rational phase plateau: exact degrees 100 through 190

Transfer 285 extends [stable degree-sixteen phase bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md). T_d is the anchored rational Newton polynomial phase set of degree <=d, with all decimal iterates lying in circle arc norm <=3/25.

## Main theorem
For every 100<=d<=190,

    |T_d| = 9^100 + 65,608, with exactly three surviving primary sectors (9,11,101).

For 17<=d<=99, no other primary sectors occur either; the exact degree-specific 101 counts remain open. Nonzero 101 phases exist already at degree25, namely f(j)=c j^25/101 for the eight nonzero allowed c. Below degree25 no 101 phase can be equivariant under any input multiplicative subgroup of order >=4 (with scalar output character). In particular the first possible degree17 nonzero 101 phase would need less symmetry.

## Prime guardian sweep
Use the source's protected prime-power bound and its Weil cutoff p<2(d−1)^2 for p>d. For d<=190 all p<71442 suffice, including p<=d. Enumerate protected p^w with w=v_p(10^ord_p(10)−1). For each positive centered numerator <=floor(3p^w/25), check every iterate through the actual protected period; use sign symmetry. 7,074 primes, 28,688,448 positive candidates. Only the six following protected grids have nonzero values.

- p=3, q=9, period 1, alphabet size 3; positive allowed: 1.
- p=11, q=11, period 2, alphabet size 3; positive allowed: 1.
- p=101, q=101, period 4, alphabet size 9; positive allowed: 1,9,10,11.
- p=9091, q=9091, period 10, alphabet size 51; positive allowed: 1,9,10,81,90,91,99,100,101,809,810,819,899,900,901,909,910,919,990,991,999,1000,1001,1009,1010.
- p=9901, q=9901, period 12, alphabet size 49; positive allowed: 1,9,10,11,89,90,99,100,109,110,890,891,900,901,989,990,991,999,1000,1001,1089,1090,1099,1100.
- p=52579, q=52579, period 18, alphabet size 19; positive allowed: 479,521,531,4679,4790,5210,5310,5311,5789.

p9901 and 52579 are excluded through degree190 by the root-count requirement p<=d*alphabet_size. p9091 requires a stronger register:
- For d=190, moments k=0..47 all vanish, as 47*190=8930<9090. For any lower degree the same constraints hold. On its 51-symbol alphabet A, the multiplicity nullspace is exactly the 3-dimensional set n_a=h(a)/P'(a) mod9091 with deg h<=2, P=∏(X−a). This follows by the same Vandermonde/Lagrange leading-coefficient argument as the source.
- The counts at 0,1,−1 determine h uniquely. All each <=190, with n0>=1 from anchor. Enumerate only 190·191²=6,931,390 candidate triples, interpolate their remaining counts, require all at most190 and total9091. NONE. In fact only 14 triples reach the seventh coefficient (zero-index position 7), all fail there. This exhausts all frequency candidates, not only symmetric polynomials.

Consequently only 9,11,101 survive for d<=190. They cannot coexist nontrivially: the 9 sector's nonzero values are ±1/9, fixed by decimal shift, and 11 sector's ±1/11 alternate sign. The 101 sector consists of 0 and the two four-cycles ±{1,10}, ±{9,11}; at some iterate it attains absolute magnitude >=10/101 and can choose either sign in that parity of the clock. Hence a nonzero 9 or 11 component at a chosen independent input has a simultaneous sign-aligned large 101 value under decimal iterates, violating 3/25. For 9 vs11 the source's sign argument applies. CRT isolates inputs even with the period-nine 3-primary functions. Conversely every function on each permitted primary alphabet that meets degree is stable. The 9-sector count saturates at 3^8=6561 at degree14; the 11-sector at 3^10=59049 at degree10. The 101 sector saturates at 9^100 at degree100 by ordinary finite-field interpolation and anchoring. Their only shared function is zero, subtract two from their sum. This establishes the exact plateau.

## Degree17..24 symmetry obstruction at 101
For d=17 the weaker value-count moment test has minimum possible maximum count 17, with exactly two candidate histograms:
[{"u":49,"v":0,"z":10,"n":[13,8,12,7,17,17,7,12,8]},{"u":49,"v":0,"z":91,"n":[13,7,17,8,12,12,8,17,7]}].
Thus value moments alone do NOT exclude degree17. To check multiplicative symmetry let L|100,L>=4 and ζ primitive Lth root. If f(ζ x)=ζ^k f(x), a nonzero output must have its entire scalar orbit inside A. Possible output order is 1,2,4,5 (divisor of100 <=8), but 5 is excluded by testing the eight A units' orbits under 2^20=95 mod101. Hence 4k≡0 modL. Polynomial exponents must be k modL, and f(0)=0 excludes exponent0. Enumerate allowed values at enough distinct coset representatives of μ_L to uniquely interpolate this power basis (a Vandermonde in x^L times x^k); check all remaining representatives, since the character preserves A. At d=24 the following candidate counts (including zero) give no nonzero polynomial:
[{"L":4,"k":0,"d":24,"hits":0,"tot":531441},{"L":4,"k":1,"d":24,"hits":0,"tot":531441},{"L":4,"k":2,"d":24,"hits":0,"tot":531441},{"L":4,"k":3,"d":24,"hits":0,"tot":531441},{"L":5,"k":0,"d":24,"hits":0,"tot":6561},{"L":10,"k":0,"d":24,"hits":0,"tot":81},{"L":10,"k":5,"d":24,"hits":0,"tot":81},{"L":20,"k":0,"d":24,"hits":0,"tot":9},{"L":20,"k":5,"d":24,"hits":0,"tot":9},{"L":20,"k":10,"d":24,"hits":0,"tot":9},{"L":20,"k":15,"d":24,"hits":0,"tot":9}]
Every lower-degree such polynomial would occur in the scan. Degree25 monomial x^25 gives μ4 and its allowed scalar multiples, proving actual entry for this symmetry-restricted bank. General lower-degree 101 phases remain unresolved, and no π-specific approximation follows.

## Exact replay (prime sweep and 9091 moments)
```js
function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true}
function modpow(a,b,m){let v=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)v=v*a%m;return v}
let out=[],checks=0,pr=0;for(let p=3;p<2*189**2;p++)if(p!==5&&prime(p)){pr++;let t=1,r=10%p;while(r!==1){r=r*10%p;t++}let q=BigInt(p),P=q*q;while(modpow(10n,BigInt(t),P)===1n){q=P;P*=BigInt(p)}let Q=Number(q);if(Q>1e8)throw Error("increase exact scan cap");let A=[];for(let x=1;x<=Math.floor(3*Q/25);x++){checks++;let y=x,ok=true;for(let j=0;j<t;j++){if(25*Math.min(y,Q-y)>3*Q){ok=false;break}y=10*y%Q}if(ok)A.push(x)}if(A.length)out.push({p,Q,t,A,n:A.length*2+1})}
console.log({checks,pr,out});
let p=9091,d=190,A=[0,...out.find(x=>x.p===p).A.flatMap(a=>[a,p-a])];let mod=x=>(x%p+p)%p,pow=(a,n)=>{let z=1;for(;n;n>>=1,a=a*a%p)if(n&1)z=z*a%p;return z};
let w=A.map(a=>pow(A.reduce((s,b)=>a===b?s:mod(s*(a-b)),1),p-2)),k=3;
let M=A.map((a,i)=>Array.from({length:k},(_,j)=>{let x=1;for(let l=0;l<k;l++)if(l!==j)x=mod(x*(a-A[l])*pow(mod(A[j]-A[l]),p-2));return mod(w[i]*x*pow(w[j],p-2))}));
let hits=[];for(let i=1;i<=d;i++)for(let j=0;j<=d;j++)for(let l=0;l<=d;l++){let sum=i+j+l,ok=true,c=3;for(;c<A.length;c++){let v=(M[c][0]*i+M[c][1]*j+M[c][2]*l)%p;if(v>d||(sum+=v)>p){ok=false;break}}if(ok&&sum===p)hits.push([i,j,l])}console.log(hits);
```
Symmetric 101 scan replay follows with the same mod and pow definitions specialized to 101.
```js
{let p=101,mod=x=>(x%p+p)%p,A=[0,1,9,10,11,90,91,92,100],allowed=new Set(A),g=2;function pow(a,n){let x=1;for(;n;n>>=1,a=a*a%p)if(n&1)x=x*a%p;return x}
function invMat(A){let n=A.length,M=A.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>i===j?1:0)]);for(let j=0;j<n;j++){let k=j;while(k<n&&!M[k][j])k++;if(k===n)throw Error("singular");[M[k],M[j]]=[M[j],M[k]];let c=pow(M[j][j],99);M[j]=M[j].map(x=>x*c%p);for(let i=0;i<n;i++)if(i!==j){let c=M[i][j];M[i]=M[i].map((x,k)=>mod(x-c*M[j][k]))}}return M.map(r=>r.slice(n))}
function scan(L,k,d){let n=100/L,E=[];for(let e=k||L;e<=d;e+=L)E.push(e);if(!E.length)return null;let t=E.length,rep=Array.from({length:n},(_,i)=>pow(g,i)),M=rep.map(x=>E.map(e=>pow(x,e))),V=invMat(M.slice(0,t));let coeff=M.slice(t).map(r=>Array.from({length:t},(_,i)=>r.reduce((s,x,j)=>mod(s+x*V[j][i]),0))),ss=Array(coeff.length).fill(0),v=Array(t).fill(0),hits=0,tot=0;function rec(i){if(i===t){tot++;if(!v.some(Boolean)||ss.some(x=>!allowed.has(x)))return;hits++;return}for(let a of A){v[i]=a;for(let j=0;j<ss.length;j++)ss[j]=mod(ss[j]+a*coeff[j][i]);rec(i+1);for(let j=0;j<ss.length;j++)ss[j]=mod(ss[j]-a*coeff[j][i])}}rec(0);return {L,k,d,hits,tot}}
console.log([4,5,10,20,25,50,100].flatMap(L=>Array.from({length:L},(_,k)=>(4*k)%L===0?scan(L,k,24):null).filter(Boolean)))}
```

## Fresh archive lenses
- [opus:2026-03-23:S224](https://github.com/eliottcassidy2000/math/commit/696dcf3deade04ee54b9f9c4947040ce6f1545e6): opus-2026-03-23-S224: triple-view — black triangle-free theorem + CLAUDE.md triple directive
- [klein:2026-06-29:S33](https://github.com/eliottcassidy2000/math/commit/d934794af1aae073e9b0a5c0ddf7bc52d26dc7d4): klein-2026-06-29-S33: HYP-3726 -- the cheeky connection = Heegner/class number 1 (Phi_6=c=1 Rabinowitz poly disc -3; apex tower 2,3,7,43 = Sylvester INTERSECT Heegner; 163=Ramanujan; sqrt3 ties margin-sum to Kershner) -- REAL number theory but CAVEATED: CONCEDE MISTAKE-087 (n/Phi_6 NOT the covering-min; this is the construction's elegance, not the LRC optimum); floor M>=1/n untouched; true covering-min = spread/mediant-side family
- [kps:2026-07-09:S111](https://github.com/eliottcassidy2000/math/commit/52e71f44e8ecbfab4474b7ad29d2ae40083b0910): kps-2026-07-09-S111: M(AP)=1/14 EXACTLY (LRCAPTight.lean sorry-free). Tight <= half via Mathlib Dirichlet (Real.exists_nat_abs_mul_sub_round_le n=13 => k in {1..13}, |k tau-round|<=1/14 => minReach(AP)<=1/14 every tau => Mreach<=1/14). Helpers nearInt_le_abs_sub (nearInt<=|x-m| via distZ=infDist) + minReach_le. mreach_AP_eq (le_antisymm with S110 >=). AP = LRC(14) equality extremal fully formalized, pins the klein-S206/mac-mini tight locus. session log
The triple-view atlas motivates separating the three competing primary channels instead of combining cardinalities indiscriminately. The Heegner checkpoint distinguished the beauty of a construction from actual extremality; x^25 is a witness, not the unrestricted first degree at 101. The exact AP Dirichlet cap shows how a small finite bound can close an entire range; at 9091 the 3-coordinate Vandermonde register rules out all candidates through 190. Euclid's [projective conic fiber decomposition](https://github.com/eliottcassidy2000/each-problem/commit/19a1a5aa6bcee830ab2cad7ddfc3aaca7283c2a2) likewise makes an orbit's small governing register explicit. No general π approximation theorem.
