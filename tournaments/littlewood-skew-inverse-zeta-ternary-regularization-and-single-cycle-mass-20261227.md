# Exponential skew spectral zeta, exact ternary regularization, and the vanishing single-cycle mass

Archive pass 918, index654/raw655: [Opus S92k](https://github.com/eliottcassidy2000/math/commit/884df373076afad8977d902e5b966fa86cdf7700). The source's analogy to Vinogradov/Lindelöf has several precise arithmetic distinctions. This note turns them into actual finite-tournament results, not an assertion about the Riemann zeta function.

## 1. Audit: count scales and true Paley eigenvalues

For prime p=3 mod4, Fourier characters diagonalize the Paley adjacency matrix: constant eigenvalue (p-1)/2, and (-1±i sqrt(p))/2, each with multiplicity (p-1)/2. Reversing the residue convention only changes the sign of the imaginary part. The archived numerical print takes the real part of the Gauss sum, incorrectly losing both magnitudes. Prime p=5 with quadratic residues gives a symmetric graph, not a tournament. The archive's prime-sum bound at all rationals contradicts even q=2: odd primes have phase -1 there, so the sum is of order N/log N, not O(sqrt(N) log^4 N).

For regular tournaments A=(J-I+S)/2 is normal. Define the finite spectral zeta as sum over nonzero eigenvalues of |lambda|^(-s), with the positive real logarithm. Its absolute size on Re(s)=sigma>0 is bounded by its real value at sigma. For Paley,

    Z_A(s)=((p-1)/2)^(-s)+(p-1)(sqrt(p+1)/2)^(-s),
    Z_S(s)=(p-1)p^(-s/2).

At s=1/2 the two scale as p^(3/4) (with their respective constants); after dividing the matrices by p both scale as p^(5/4). The archive's uniform D-grid is a different model, and its sum is ∼2D, not sqrt(D).

A useful genuine extremum: for every odd regular n-tournament and real sigma>0, the nonconstant adjacency eigenvalues have real part -1/2 and total squared modulus (n²-1)/4. Jensen applied to x^(-sigma/2) yields

    Z_A(sigma) >= ((n-1)/2)^(-sigma) + (n-1)((n+1)/4)^(-sigma/2),

with equality iff the nonconstant eigenvalue moduli are all equal, i.e. iff the tournament is doubly regular. Indeed the skew squared Gram is then nI-J, giving the uniform common-outneighbor count (n-3)/4. Paley reaches the bound. Also Z_A(sigma)<=((n-1)/2)^(-sigma)+(n-1)2^sigma for all regular boards, from |lambda|>=1/2. This is a true polynomial envelope on the unnormalized **regular adjacency** bank.

The archive's proposed Hamilton Lindelöf exponent mu→1/2 is impossible: a uniformly random tournament has E H=n!/2^(n-1), by considering each permutation, so max H lies between this and n! and log(max H)/log(n!)→1. The eta factor is 1-2^(1-s), whereas deleting the even integers gives 1-2^(-s); neither yields Lindelöf. These elementary distinctions do not establish a prime minor arc estimate.

## 2. New: strong unimodular skew tournaments with exponentially small singular values

For any even n=2m>=4 there is a strong tournament skew adjacency S with determinant 1 and an entry of S^(-1) of magnitude 3^(m-2). In particular its least singular value is at most 3^(-(m-2)); its skew spectral zeta at any fixed real sigma>0 is at least 3^[sigma(m-2)]. Thus a polynomial spectral-zeta bound over all strong tournaments is false for the **skew** operator, even without dividing by n. This does not contradict the regular-adjacency upper bound above.

Start S_2=[[0,1],[-1,0]], B=S_2^(-1). For any signed contact vector b (all entries ±1), attach a twin pair with identical contacts from the old vertices, orienting the first new vertex toward the second. The new skew matrix is

    S' = [[S, b, b],[-b^t,0,1],[-b^t,-1,0]].

Since b^t B b=0, the Schur complement is exactly [[0,1],[-1,0]], so det S'=det S=1. Writing c=B b, the inverse is exactly

    B' = [[B,-c,c],[c^t,0,-1],[-c^t,1,0]].

For the first attachment choose b=(-1,+1), forming a strong four-board. For each later attachment take b_i=sign(B_(0i)), with sign(0)=+1. The old first row's l1 norm L satisfies (B b)_0=L. Since the appended entries are -L,+L, its new l1 norm is 3L. Starting at n=2 with L=1, the first attachment also triples L. Therefore L=3^(m-1) at n=2m, with most recently added entries of magnitude 3^(m-2). All later b are mixed because the first row contains both signs. The attached pair can reach the old strong tournament and be reached from it, preserving strong connectivity. The inverse is integer at every step and no near-zero determinant or floating arithmetic is involved.

Unlike a spectral-radius estimate, this detects conditioning of the entire named skew operator: a unimodular determinant says nothing about a least real singular value. The normalized S/n only worsens the bound.

## 3. The same construction forces exact ternary-power weighted regularization

For an odd skew tournament matrix S of order 2m+1, every even-order deletion principal minor has an odd nonzero Pfaffian: modulo 2 its matching terms all equal 1 and their number (2m-1)!! is odd. Thus rank is exactly 2m; the kernel is one-dimensional, with all coordinates nonzero, given up to an overall sign by the signed Pfaffian cofactors. A diagonal ±1 switching DSD preserves the skew sign condition; exactly one switching choice up to a global sign sends the kernel to a positive ray. Its primitive positive integer vector w consists of odd coordinates.

A regular blow-up by odd-sized regular child tournaments with those weights has centered score zero exactly when S w=0. So the minimum total size of such a blow-up of the positively switched quotient is Σw_i, because the ray is unique and primitive. This gives a concrete interpretation of the weighted Gallai balance condition from [pass 915](https://github.com/eliottcassidy2000/each-problem/commit/c5bd672d684d51f430aa633e7db42a8c35bc15bb). It is not a claim about arbitrary tournament embeddings.

Use our even-order S and attach a *single* final apex with the same contact choice b:

    S_odd=[[S,b],[-b^t,0]], kernel=(-B b,1).

The last coordinate 1 guarantees this integer kernel is primitive. At each m its absolute coordinates are

    (3^(m-1),3^(m-1),3^(m-2),3^(m-2),...,3,3,1,1,1).

Proof: for m=1, b=(-1,1) gives absolute coordinates (1,1,1). At m=2 the inverse row sign choice gives c=(3,3,1,1). Thereafter b'=(b,-1,+1) since the freshly appended entries of the first inverse row are -L,+L. The inverse update gives B'b'=(3c,-1,-1) using c^t b=0. The induction supplies the complete cofactor magnitude multiset and exact minimum total regular blow-up size

    2(1+3+...+3^(m-1))+1=3^m.

For example 9-site quotients in this family need at least 81 sites in their balanced regular blow-up; 21 sites need 59049. The positive weight criterion itself ensures strong connectivity (a cut of nonzero weights all oriented one way contradicts w-skew conservation). At the largest weights, each is one-third of total, and the remaining weights sum to the same value. The balanced equations force the two largest sites and the remainder to form a cyclic triangle of modules: if a→b and both have weight W/3, a has used its entire outbound weight on b, while b must beat the entire remainder. Hence the weighted quotient recursively has a ternary shell. This explains the exact powers of three as actual physical sizes, distinct from the labelled ambiguity exponent v3(n!) in the previous session.

Exact integer replay (BigInt) validates the block inverse and strong connectivity through n=40, all weights and the 3-power tariff:
```javascript
let S=[[0n,1n],[-1n,0n]],B=[[0n,-1n],[1n,0n]];
for(let m=1;m<=20;m++){
 let n=S.length,L=B[0].reduce((s,x)=>s+(x<0n?-x:x),0n);
 if(L!==3n**BigInt(m-1))throw Error("row growth");
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)
   if(S[i].reduce((s,z,k)=>s+z*B[k][j],0n)!==BigInt(i===j))throw Error("inverse");
 let b=B[0].map((x,i)=>m===1?(i===0?-1n:1n):x<0n?-1n:1n);
 let c=B.map(row=>row.reduce((s,z,j)=>s+z*b[j],0n));
 if(c.reduce((s,z)=>s+(z<0n?-z:z),1n)!==3n**BigInt(m))throw Error("weight sum");
 S=[...S.map((row,i)=>[...row,b[i],b[i]]),[...b.map(z=>-z),0n,1n],[...b.map(z=>-z),-1n,0n]];
 B=[...B.map((row,i)=>[...row,-c[i],c[i]]),[...c,0n,-1n],[...c.map(z=>-z),1n,0n]];
}
```

## 4. Single odd cycles are not the dominant Hamilton component in the random ensemble

Let alpha1 count all directed odd simple cycles. In an independent uniform tournament the expected count of length l is (n)_l/(l 2^l). Comparing with E H=n!/2^(n-1) gives the exact ratio of expected single-cycle contribution:

    E[2 alpha1]/E H = sum_{0<=r<=n-3, n-r odd} 2^r/[r!(n-r)].

For n odd this is asymptotic to cosh(2)/n; for n even to sinh(2)/n. Proof: restrict to bounded r, multiply by n and apply dominated convergence on r<=n/2, with the remaining factorial tail smaller than any inverse power of n. Thus the archive's major/minor metaphor is reversed in the ensemble: the single-cycle contribution is vanishing, not dominant. Combined with the known random Hamilton concentration in [the even-block Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), Markov's inequality also implies 2 alpha1/H→0 in probability. This is not a statement about every Paley board or an extremal board.

## 5. Cross-index

[Skew residue corrections](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) warn against treating a signed integer determinant as a spectral estimate. [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) tracks actual spectral scaling rather than an arithmetic grid. [Prime-power endpoint chambers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/littlewood-gilbreath-prime-power-block-endpoint-chambers.md) keep physical depth and a named coefficient separate, much as the exact ternary weight tariff does. Gauss's [odd-Pfaffian weight-ray observation](https://github.com/eliottcassidy2000/each-problem/commit/2d33c68af952ed068547d88a243cd74942b03394) independently connects balanced quotients to primitive cofactors; our explicit inverse tower shows exponential magnitude even with unimodular even minors. Next: determine whether a stronger than exponential lower bound holds for the largest regularization tariff, or a polynomial skew-inverse bound can be restored inside regular tournaments. No Riemann/Lindelöf or prime representation theorem is implied.
