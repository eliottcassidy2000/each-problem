# S154: full mixed-prefix primitive orbit at every 7-, 13-, and 19-power, simultaneously

Chronological transfer 526/5415, index 5171, S154, frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. This closes the archived higher-power question for the three named primes. It uses the literal tournament transport of [the source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/full_prefix/NOTE.md).

On column coordinates z=(Y,X), q2 acts by A=[[11,4],[18,7]], b acts by B=[[5,2],[8,3]], seed z=(25,34), and parity is the number of b symbols modulo 2. In the even layer h=Y+6 and both literal companion counts 3h+2 and 3h+4 correspond to actual strong tournaments, by the inherited transport theorem.

**Theorem.** For every M=7^a 13^b 19^c with a,b,c nonnegative, the mixed-prefix orbit in each parity layer is all z modulo M primitive at every prime dividing M (not both coordinates zero modulo any such prime). Consequently each actual companion family separately attains every residue modulo M, and every odd residue modulo 2M, infinitely often. This resolves the higher-power phase obstructions for these three primes, not arbitrary odd moduli, exact integer attainment, prime or 7p coverage.

## Base certificate at the familiar order 1729

Put m=7*13*19=1729. A finite exact BFS from (0,25,34) marks exactly 2*(7^2-1)*(13^2-1)*(19^2-1) = 5,806,080 states, with zero membership mismatches among all 2m^2 states. The following reproducible JavaScript uses only exact bounded integer arithmetic and gives a full orbit certificate (not sampling). Matrices have determinants 5 and -1, so all reached states are primitive. Closure terminates because the states are finite.

```js
let m=1729,m2=m*m,total=2*m2;
let seen=new Uint8Array(total),q=new Int32Array(total);
let start=25*m+34;seen[start]=1;q[0]=start;let tail=1;
for(let h=0;h<tail;h++){
 let state=q[h],p=state>=m2?1:0,u=state-p*m2;
 let Y=Math.floor(u/m),X=u%m;
 let a=p*m2+((11*Y+4*X)%m)*m+(18*Y+7*X)%m;
 let b=(1-p)*m2+((5*Y+2*X)%m)*m+(8*Y+3*X)%m;
 if(!seen[a]){seen[a]=1;q[tail++]=a}
 if(!seen[b]){seen[b]=1;q[tail++]=b}
}
if(tail!==5806080)throw Error("wrong cardinality");
for(let k=0;k<total;k++){
 let u=k%m2,Y=Math.floor(u/m),X=u%m;
 let ok=[7,13,19].every(p=>Y%p!==0||X%p!==0);
 if(!!seen[k]!==ok)throw Error("orbit mismatch");
}
```

## Three tangent generators make the entire infinite ladder lift

Take G=B^144. Direct modular powering gives G identically I modulo all three primes, with determinant 1 and even b parity. For p=7,13,19 let D_p=(G-I)/p mod p. Conjugate it by A, A^2; use entries (top-left, top-right, bottom-left) to identify sl_2(F_p), because trace is zero.

The three rows and their determinant mod p are

| p | D | A D A^-1 | A^2 D A^-2 | det |
|---|---|---|---|---|
| 7 | (5,3,5) | (5,5,3) | (0,1,5) | 4 |
| 13 | (4,8,6) | (5,0,2) | (12,7,9) | 12 |
| 19 | (16,13,14) | (10,11,10) | (2,5,7) | 3 |

These exact determinants show each tangent bank spans sl_2(F_p). To check the first column independently by repeated squaring, G mod p^2 has flattened entries (36,21,35,15), (53,104,78,118), (305,247,266,58), respectively. In all cases G has trace-zero tangent because det G=1.

At a finite modulus, inverses of A and B are also positive words: both are invertible and have finite order on the pair coordinates together with the parity mark. Thus the three actual conjugates G_j=A^j G A^-j (j=0,1,2) are allowable positive mixed-prefix words modulo that modulus, with even parity. This is not an assertion that a negative power is a literal negative-length tournament construction.

Now suppose a chosen word has reached the target primitive vector at all current powers p^f_p, with f_p>=1 for the three primes. To advance the exponent at one chosen p by one, raise each G_j to the exponent E=p^(f_p-1) product_{q!=p} q^(f_q-1). By binomial expansion, at every other prime q it is identity mod q^f_q. At p it is I+p^f_p u D_{p,j} mod p^(f_p+1), with u=product_{q!=p} q^(f_q-1) a unit modulo p. Here G_j lives in the localization with denominators powers of 5, harmless at these primes. The binomial expansion holds for every odd p and matrix I+pC, by successive p-th powers.

The three vectors D_{p,j} z span F_p^2 whenever z is nonzero mod p: every traceless 2x2 matrix belongs to their span, and the full traceless matrix space maps any nonzero vector onto the entire two-dimensional space (choose a basis taking z to e_1 and prescribe the first column arbitrarily). Therefore choosing exponents 0,...,p-1 on these three powered words realizes any next vector digit while retaining the other prime-power digits and parity. Induction starting from the checked 1729 orbit proves the statement for all positive exponents. Projection gives any zero exponent.

For prescribed Y modulo M choose X=1. This is primitive. The even parity layer yields each companion's desired residue by invertibility of 3, and the parity of actual Hamilton counts gives the odd lift modulo 2M. A positive power of A acts identically on the finite state modulo M; append that power repeatedly. A has positive entries and the positive literal state strictly grows, so the resulting integer counts are distinct and unbounded. The two companions remain correlated, differing by two for the same word.

Three archive lenses: [seven-adic regular lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/golden/SEVEN_ADIC.md), [thirteen-adic singular image](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/padic13/REFINEMENT.md), [mixed-prefix finite orbit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session154_gadgets_20261103/full_prefix/NOTE.md). The peer's [prime-cubic characteristic-p carrier](https://github.com/eliottcassidy2000/each-problem/commit/180648b6d4145ba5e38931f48386be381a5e4e5f) likewise needs an inter-block seam instead of a single Jordan clock; here the three conjugated traceless directions release the scalar phase obstruction. The original sparse-family bound remains in force. This is congruence coverage for three primes, not unrestricted Chan–Pak.
