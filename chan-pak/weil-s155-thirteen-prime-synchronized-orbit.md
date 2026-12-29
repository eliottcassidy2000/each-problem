# S155: thirteen-prime synchronized tournament-prefix orbit

Chronological transfer 527/5415, index 5172, S155, frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. **Historical credit:** S155 already proves the 7,13,19 and 31 joint orbit at arbitrary powers in [prefix19](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix19/NOTE.md) and [prefix31](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix31/NOTE.md). Our immediately preceding S154 transfer independently reproduced the three-prime result, using a full traceless tangent basis rather than seed-fibre basis. The new extension here adds **nine more distinct primes simultaneously**, not merely separate local modular coverage.

Let A=[[11,4],[18,7]], B=[[5,2],[8,3]], and v0=(25,34) as a column, with a parity bit recording the number of B letters. Use the inherited literal construction giving strong tournament companions 3Y+20 and 3Y+22 on even parity. Define the fixed prime bank

    P = {7,13,19,31,17,29,47,67,73,79,83,89,101}.

**Theorem.** For arbitrary nonnegative exponents a_p, put N=product p^a_p. In each parity layer the actual positive mixed-prefix orbit modulo N is precisely the vectors primitive at every p dividing N. In particular both genuine companion families separately attain all residues modulo N and all odd residues modulo 2N infinitely often. This does not claim any exact integer height, prime quotient, or coverage at every prime.

## Step 1: isolate each new base prime without a huge joint enumeration

The four-prime base orbit is the earlier archived theorem. Suppose all primitive vectors at the current squarefree base m, with both parities, have been reached. Let L be a common order multiple for A mod m and K an even common order multiple for B mod m. For any new prime p, the four even-parity loop elements

    G=A^L, B G B^-1, H=B^K, A H A^-1

fix the entire old base. (The B conjugate contains one B and one inverse B, giving even parity.) If their positive orbit on one nonzero vector mod p equals all p^2-1 nonzero vectors, it acts transitively on every nonzero vector because each generator is invertible on the finite set. Choose a word to hit the prescribed old base vector and parity, then use these loops to adjust its p component. They fix the old base, proving the enlarged squarefree base. All negative symbols in finite modulus are positive powers of the augmented generators in GL_2(Z/N) x Z/2, so no signed construction is inferred.

Starting with L=95760 and K=576 for the old four primes, the following independent table proves each extension. Matrices are row-major, entries modulo the indicated new prime, and the last column is the exact orbit size from (0,1). After a row update L,K by lcm with the actual A and B orders at that prime. The table uses only tiny two-dimensional local orbits, not a product-size enumeration.

| p | L | K | G | BGB^-1 | H | AHA^-1 | orbit |
|---|---:|---:|---|---|---|---|---:|
| 17 | 95760 | 576 | 1,0,0,1 | 1,0,0,1 | 9,16,13,10 | 5,11,14,14 | 288 |
| 29 | 95760 | 9792 | 1,0,0,1 | 1,0,0,1 | 0,6,24,23 | 18,4,15,5 | 840 |
| 47 | 95760 | 48960 | 38,0,0,38 | 38,0,0,38 | 40,10,40,30 | 12,26,43,11 | 2208 |
| 67 | 4404960 | 1126080 | 26,65,58,28 | 32,61,1,22 | 1,0,0,1 | 1,0,0,1 | 4488 |
| 73 | 48454560 | 1126080 | 1,0,0,1 | 1,0,0,1 | 3,26,31,50 | 47,53,48,6 | 5328 |
| 79 | 48454560 | 41664960 | 52,6,27,46 | 34,18,76,64 | 1,0,0,1 | 1,0,0,1 | 6240 |
| 83 | 629909280 | 41664960 | 38,0,0,38 | 38,0,0,38 | 62,27,25,35 | 3,37,39,11 | 6888 |
| 89 | 25826280480 | 1708263360 | 1,0,0,1 | 1,0,0,1 | 4,42,79,51 | 11,38,1,44 | 7920 |
| 101 | 25826280480 | 18790896960 | 62,28,25,34 | 79,84,87,17 | 1,25,100,77 | 32,65,91,46 | 10200 |

The resulting common multiples are L=129131402400, K=93954484800.

## Step 2: full traceless tangent span at every prime

Using the final common even power K=93954484800, put U=B^K. For each p in P, U=I mod p, det U=1, even parity. The three traceless directions D=(U-I)/p, ADA^-1, A^2DA^-2 modulo p have the following determinant in the coordinates (top-left,top-right,bottom-left), in bank order:

    primes: 7, 13, 19, 31, 17, 29, 47, 67, 73, 79, 83, 89, 101
    dets:   4, 8, 2, 15, 13, 24, 39, 60, 16, 74, 52, 88, 99

Every determinant is nonzero. The proof of [the S154 independent tangent method](https://github.com/eliottcassidy2000/each-problem/commit/82c86b407d7c1e65aa7852d2a89f5453cd918966) now applies verbatim for the thirteen primes: at current depths f_p>=1, raise U and its conjugates to E=p^(f_p-1) product_{q!=p}q^(f_q-1). Binomial expansion fixes other established prime-power residues and lets the three tangent generators add arbitrary next vector digits at p because sl2(F_p) sends any nonzero vector onto F_p^2. By induction all lifts of the enlarged squarefree base are reached, preserving parity. Projection handles zero exponents, and repeating a positive power of A acting trivially modulo N gives unbounded distinct integer counts.

## Reproducible compact certificate

Given the exact four-prime base from S155, this independent JS verifies every new base row and the final tangent determinants without trusting displayed matrix values. All matrix multiplications are modulo p or p^2, with products below 2^53. Exponents use BigInt. The order calculation and local BFS are finite.

```js
const A=[11,4,18,7], B=[5,2,8,3], md=(x,p)=>((x%p)+p)%p;
const I=[1,0,0,1];
function mul(A,B,m){return [A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]].map(x=>md(x,m))}
function pow(M,n,m){let r=I;while(n){if(n%2n)r=mul(r,M,m);M=mul(M,M,m);n/=2n}return r}
function inv(x,p){for(let i=1;i<p;i++)if(md(x*i,p)===1)return i;throw Error("bad determinant")}
function invmat(M,p){let d=inv(M[0]*M[3]-M[1]*M[2],p);return [M[3],-M[1],-M[2],M[0]].map(x=>md(x*d,p))}
function order(M,p){let r=I;for(let k=1;k<=p*(p*p-1);k++){r=mul(r,M,p);if(r.join()==I.join())return BigInt(k)}throw Error("order")}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a*b/gcd(a,b)}
function orbit(p,gen){let seen=new Set([1]),q=[1];for(let i=0;i<q.length;i++){
 let y=Math.floor(q[i]/p),x=q[i]%p;for(let M of gen){
 let j=md(M[0]*y+M[1]*x,p)*p+md(M[2]*y+M[3]*x,p);
 if(!seen.has(j)){seen.add(j);q.push(j)}
 }}return q.length}
let P=[7,13,19,31],L=95760n,K=576n;
for(let p of [17,29,47,67,73,79,83,89,101]){
 for(let r of P)if(pow(A,L,r).join()!=I.join()||pow(B,K,r).join()!=I.join())throw Error("old base");
 let G=pow(A,L,p),H=pow(B,K,p);
 if(orbit(p,[G,mul(mul(B,G,p),invmat(B,p),p),H,mul(mul(A,H,p),invmat(A,p),p)])!==p*p-1)throw Error("orbit");
 P.push(p);L=lcm(L,order(A,p));K=lcm(K,order(B,p));
}
for(let p of P){
 let P2=pow(B,K,p*p);if(P2.map(x=>x%p).join()!=I.join())throw Error("loop");
 let D=P2.map((x,i)=>md((x-(i===0||i===3?1:0))/p,p));
 let E=mul(mul(A,D,p),invmat(A,p),p),F=mul(mul(A,E,p),invmat(A,p),p);
 let det=md(D[0]*(E[1]*F[2]-E[2]*F[1])-D[1]*(E[0]*F[2]-E[2]*F[0])+D[2]*(E[0]*F[1]-E[1]*F[0]),p);
 if(det===0||md(D[0]+D[3],p)!==0)throw Error("tangent");
}
```

Note that the order search bound p*(p^2-1) suffices for any element of GL2(F_p): semisimple orders divide p^2-1, and a nontrivial Jordan block has order dividing p(p-1). This simple split also shows termination analytically. The final base contains 13 rather than four simultaneous primes; no claim of maximality or a theorem for all sufficiently large primes.

Three archive lenses: [four-prime isolated kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix31/NOTE.md), [subcritical exact-output family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/sparse/NOTE.md), [mixed-return physical boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/returns/MIXED.md). The peer's [all-depth binary compression](https://github.com/eliottcassidy2000/each-problem/commit/a15f9182fb703888d67cb4f4c959dea84ddc7efb) separates fixed precision from the full integer; so does this growing finite congruence bank. The archived sparse bound O(X^sigma) for sigma>0.2845 remains valid: the same family still misses almost all primes in fixed reduced classes. No unrestricted Chan–Pak theorem follows.
