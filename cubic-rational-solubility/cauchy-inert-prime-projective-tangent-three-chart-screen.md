# Inert-prime tangent screen: three exact tests at 2 for septic fields

Follow-up to [Heraclitus's dense inert-prime obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798665996009049) and the [universal zero-pattern classification](https://github.com/eliottcassidy2000/each-problem/commit/2c0e7ce0902a459bcbb41d21764868708a691d8e). The goal here is an exact finite local screen for *exceptional* primitive parameters, not a substitute for the global rational-point search.

## The projective screen

Let E/Q be cyclic of odd prime degree d≥5, let p be an inert unramified rational prime, and normalize the polar table to be integral at p by a common rational scalar. Its reduction can have zero entries even when the rational table has full support. Label conjugates by Frobenius, so A_(i+1,j+1)=A_ij^p in F_(p^d). Put M_ij(β)=A_ij/(β^(p^i)−β^(p^j)), with β∈F_(p^d)\F_p and zero diagonal.

Every primitive rational-field parameter α can be translated and scaled over Q so its integral p-adic residue lies outside F_p. Indeed in the unramified local extension choose a Z_p-basis containing 1, subtract a rational constant approximating the coefficient of 1 to sufficient precision and scale by p to make the minimum valuation of the other coefficients zero. At least one nonconstant coordinate is then nonzero modulo p; choosing a lifted residue basis makes the reduced element nonbase. If p∤d one can equivalently subtract Tr(α)/d and normalize. Rational translation and nonzero scaling preserve singularity, as do the following projective transformations.

For any fractional linear transformation h(x)=(ax+b)/(cx+e) over F_p with ae−bc≠0, β stays outside F_p and

    h(x_i)−h(x_j)=(ae−bc)(x_i−x_j)/[(cx_i+e)(cx_j+e)].

Hence M(hβ) is a common nonzero scalar times M(β) multiplied on **both** sides by the invertible diagonal matrix diag(cx_i+e). The singularity bit is unchanged. Frobenius β→β^p also preserves it, because Frobenius covariance of A and cyclic permutation of the labels leave the determinant zero bit invariant. These are projective-chart operations, not new choices of the supplied cubic point.

The combined action of PGL_2(F_p)×C_d on F_(p^d)\F_p is free when d∤p(p²−1). Any element of PGL fixing an element of degree d≥3 is the identity (its fixed-point equation is quadratic). If a combined element h Fr^j fixes β with j≠0, its d-th power h^d fixes β, so h^d=1, and the coprime group orders imply h=1, then j=0. The exact number of residue tests is consequently

    (p^d−p)/(d p(p²−1)).

For d=7 and p=2 this is **three**, not 126 or even nine. For p=3 it is 13, for p=5 it is 93. If every orbit rep has nonsingular M, no primitive parameter in E passes the native tangent gate, even when the cubic is smooth and all rational polar entries are nonzero. A singular reduction on one rep does not prove global singularity, or even an actual lift with zero determinant.

## Three representative charts and the binary reduced coefficient census

Use F_128=F_2[u]/(u^7+u+1), integer bit encoding polynomials in u. The polynomial is irreducible (all 127 nonzero elements satisfy x^127=1, as checked by the multiplication replay). The nine Frobenius/translation representatives are 2,8,10,12,14,24,26,28,30. Under inversion β↦1/β they form three full projective/Frobenius orbits:
{2,8,10}, {12,14,26}, {24,28,30}, where the listed triples refer to the nine earlier orbit representatives. Thus 2,12,24 suffice for *any* Frobenius-covariant reduced table, with entries in F_128, not just scalar binary entries.

First classify the literal 64 binary circulant tables, A_(i,i+s)=a_s∈{0,1}, s=1,...,6. These include the reduction of any trace cubic with integral rational step weights. Count number of singular projective/Frobenius orbits:
| singular orbit reps | tables |
|---:|---:|
| 0 | 6 |
| 1 | 12 |
| 2 | 16 |
| 3 | 30 |

The **only** masks passing the all-residue nonsingularity test are the six one-step supports (mask 1,2,4,8,16,32). Thus Heraclitus's one-odd-weight dense lift is exactly the complete binary-scalar residue family proved uniformly nonsingular by this inert-2 screen. Thicker supports in the reduced table cannot yield that certificate; they are not ruled out as globally nonsingular families by this local classification.

Reproducible literal finite certificate:
```js
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;
 a<<=1;if(a&128)a^=131;}return c;}
function pow(a,k){let b=1;while(k){if(k&1)b=mul(b,a);
 a=mul(a,a);k>>=1;}return b;}
for(let a=1;a<128;a++)if(pow(a,127)!==1)throw Error('field');
function fullOrbit(a){let out=new Set(),q=[a];while(q.length){
 let x=q.pop();if(out.has(x))continue;out.add(x);
 q.push(mul(x,x),x^1,pow(x,126));}return out;}
let cover=new Set();
for(let a of [2,12,24]){let s=fullOrbit(a);
 if(s.size!==42||[...s].some(x=>cover.has(x)||x<2))throw Error('orbit');
 for(let x of s)cover.add(x);}
if(cover.size!==126)throw Error('coverage');
function det(a,mask){let x=[a];for(let i=1;i<7;i++)x.push(mul(x[i-1],x[i-1]));
 let M=x.map((a,i)=>x.map((b,j)=>i===j||
   !(mask&(1<<((j-i+7)%7-1)))?0:pow(a^b,126)));
 let d=1;for(let i=0;i<7;i++){let j=i;while(j<7&&!M[j][i])j++;
 if(j===7)return 0;[M[i],M[j]]=[M[j],M[i]];
 let v=pow(M[i][i],126);d=mul(d,M[i][i]);
 for(j=i+1;j<7;j++){let c=mul(M[j][i],v);
 for(let k=i;k<7;k++)M[j][k]^=mul(c,M[i][k]);}}
 return d;}
let h=[0,0,0,0],passes=[];
for(let mask=0;mask<64;mask++){
 let n=[2,12,24].filter(a=>!det(a,mask)).length;h[n]++;
 if(!n)passes.push(mask);}
console.log(h,passes); // [6,12,16,30], [1,2,4,8,16,32]
```

The three actual orbit partitions and the binary census are finite facts; the general projective screen is a proof valid for arbitrary Frobenius-covariant coefficients and coprime group orders.

## Relation to other work

The [archived radius-versus-all-distances register](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) motivates retaining relative endpoints rather than the absolute radius; the exact diagnostic is now the two-sided diagonal change. The [Fano heptagon four-chart rank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fano-heptagon-four-charts-sharp-erasure-recovery.md) is a contrasting finite bank: projective symmetry here gives a *three*-chart quotient because the object is a seven-conjugate residue, not a triangulation. The [cyclotomic two-period trace census](https://github.com/eliottcassidy2000/each-problem/commit/2c0e7ce0902a459bcbb41d21764868708a691d8e) reminds us that failure of this point-specific tangent gate is compatible with a small rational zero of the very same cubic.

## Inert 3 independent replay, reduced from 52 to 13 addresses

Ramanujan contemporaneously reported the 52-address affine/Frobenius screen at 3 [in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798666095882929). I independently used the full projective action in F_3[u]/(u^7+u²+2), checking the field condition and the 2186-element multiplicative group generated by 5 in ternary polynomial encoding. The 13 orbits under Frobenius, x→x+1, x→2x, x→1/x have representatives 3,9,12,15,30,33,36,42,45,48,81,87,90. Each orbit has 168 sites, covering all 2184 nonbase residues.

The full 729 rational-step residue tables (ternary digits in step order +1,...,+6) give the following histogram of number of singular projective addresses:

    0:18, 2:12, 3:42, 4:90, 5:118, 6:200,
    7:108, 8:66, 9:44, 10:4, 13:27.

The all-unit IDs are 1,2,3,6,9,18,27,45,54,63,81,87,162,165,243,245,486,487, using c_1+3c_2+...+3^5 c_6. Exactly twelve consist of one nonzero step, six of a pair of opposite steps with opposite nonzero coefficients. This is an exact independent replay of the peer's histogram after dividing its singular-address counts by four, and the full projective proof applies even to non-scalar Frobenius-covariant coefficients. It cuts the local test size independently of the choice of irreducible polynomial.

Replay instructions: use ternary-polynomial encoding, multiplication modulo u^7+u²+2, the above 13 representatives, field Frobenius cubing, ordinary Gaussian elimination with the same off-diagonal denominator rule as at 2, and exhaust the 729 masks. The extra six masks at 3 give genuine all-parameter local obstructions (even for lifts with all rational polar entries nonzero). The two tests can be combined when both primes are inert, without asserting that failure to obstruct at either one implies a rational parameter.

The independent [Gauss projective reparameterization audit](https://github.com/eliottcassidy2000/each-problem/commit/32b5ba4753e6ed852fcdc2bf3d5b354c8efe29ef) is the same structural warning in the adaptive trace-dual curve problem: changing a dual basis need not change the curve. Here Möbius reparameterization cannot change a residue tangent singularity bit.
