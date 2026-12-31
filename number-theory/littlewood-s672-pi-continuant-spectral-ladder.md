# S672: a spectral ladder converging to all the odd multiples of pi squared

Source: [S672 fourth-face recurrence](https://github.com/eliottcassidy2000/math/commit/53e7178ed3d7ff144bd8fe1b242fc0ee984c82f1), which cites [Zhou–Markov, Recurrent proofs of the irrationality of certain trigonometric values, Theorem 2](https://arxiv.org/pdf/0911.1933). We read the primary paper and its integral recurrence. Here the same polynomials supply a concrete finite-to-infinite spectral ladder.

For P_0=2, P_1=4, P_n=(4n−2)P_(n−1)−tP_(n−2), write Q_n=P_n/2 and normalize F_n=Q_n n!/(2n)!.

**Exact coefficient theorem.**
Q_n(t)=Σ_{j=0}^{floor(n/2)} (−1)^j (2n−2j)!/[(n−2j)!(2j)!] t^j.
Set c(n,j) equal to the positive factorial coefficient with out-of-range entries zero. Induction reduces to c(n,j)=(4n−2)c(n−1,j)+c(n−2,j−1), since after division by c(n,j) the right side is [(4n−2)(n−2j)+(2j)(2j−1)]/[(2n−2j)(2n−2j−1)]=1. Endpoints use zero conventions. The normalized coefficients are (−1)^j/(2j)! times ∏_{r=0}^{2j−1}(n−r)/(2n−r); the latter tends to 4^-j and is bounded by 4^-j. Thus F_n→cos(√t/2) locally uniformly on C (the notation defines an entire function by its power series), including all derivatives.

**Strict algebraic ladder.** Let d_i=4i−2 for i=1,...,n. Q_n is the continuant of the tridiagonal matrix with diagonal d_i and adjacent entries √t. Divide each row and column by √d_i: F_n=det(I+√t B_n), where B_n is the symmetric weighted path with zero diagonal and entries B_i,i+1=1/√(d_i d_(i+1)). Its eigenvalues are simple because the three-term eigenvector equation is determined by its first component, and sign symmetry under alternating signs gives ± pairs. The positive roots of F_n are all simple and equal to inverse squares of the descending positive eigenvalues. Strict principal-submatrix interlacing shows every existing jth root decreases strictly with n; strictness follows from the nonzero path contacts and the recurrence (consecutive characteristic polynomials share no root). Local uniform convergence, the simple zeros of cos(√t/2), and the absence of zeros on compact sets away from those zeros give convergence of the jth root to r_j² with r_j=(2j−1)π. In particular each finite root is strictly above its limit.

**Exact asymptotic distance.** For every fixed j≥1 write r=(2j−1)π. The same integral from Zhou–Markov,
I_n(r)=∫_0^r (x(r−x))^n sin(x) dx/n!,
has I_0=2,I_1=4 and recurrence I_n=(4n−2)I_(n−1)−r²I_(n−2). Indeed q=x(r−x) has (q')²=r²−4q and q''=−2; differentiating f=q^n/n! twice and integrating by parts gives the recurrence, with endpoint terms zero for n≥2. Hence P_n(r²)=I_n(r). With a=r/2, x=a+y, sin(a+y)=(−1)^(j−1)cos y, one has
I_n(r)=(−1)^(j−1) a^(2n+1)/(n!√n) ∫_{−√n}^{√n}(1−z²/n)^n cos(az/√n) dz.
The integral tends to √π by dominated convergence (extend by zero; absolute integrand ≤e^(−z²)). Since F_n'(r²)→−(−1)^(j−1)/(4r) locally uniformly, the mean-value theorem between t_(n,j) and r² gives
t_(n,j)−r² ∼ 2r (r/2)^(2n+1)√π /[(2n)!√n].
This is stronger than an unspecified shrinking recurrence: the spectral root gap is factorial-small with an exact leading constant, for each fixed j. It does not assert uniformity in growing j or any new transcendence result.

Exact recurrence coefficient replay through n=256: 16,641 integer checks.
```js
let f=[1n];for(let i=1;i<=512;i++)f.push(f.at(-1)*BigInt(i));
let q0=[1n],q1=[2n],checks=0;
for(let n=0;n<=256;n++){
 let q=n===0?q0:n===1?q1:q1.map(x=>x*BigInt(4*n-2));
 if(n>=2){for(let j=0;j<q0.length;j++)q[j+1]=(q[j+1]??0n)-q0[j];q0=q1;q1=q}
 for(let j=0;j<=Math.floor(n/2);j++){
  const x=f[2*n-2*j]/(f[n-2*j]*f[2*j])*(j%2?-1n:1n);
  if(q[j]!==x)throw Error("coefficient mismatch");checks++
 }
}
```

The source's independent baby PH result was extended in the preceding [S671 transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/aaf1cf50609c21d1ef5c989a566a4e93af7e6035); its assigned representation-face tournament is a methodological rubric, not a universal theorem. The spectral continuant makes the recursive boundary transition exact in this case.
