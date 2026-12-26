# S184 transfer: exact Markov spectral multiplicity polynomial and least eigenvalue

Source: [S184 actual 620-line computation](https://github.com/eliottcassidy2000/math/blob/81f9d14c7ee79472cddcf10466c4bc6130b5a38f/04-computation/Gn_spectral_edge_s184.py) and its recorded output. The archived spectrum at n=3,4,5 is correct, but the predicted general denominator and gap are not. We distinguish the weighted flip-Markov quotient from the simple metagraph adjacency.

Let m=binom(n,2). On the labeled tournament cube use antisymmetric signs x_ij and the one-uniform-arc-flip Markov operator. Its degree-k Walsh eigenspace has eigenvalue 1−2k/m. Relabeling vertices acts as a signed permutation on these monomials and commutes with the flip operator; the quotient chain on tournament isomorphism classes therefore has multiplicities equal to invariant dimensions V_k. Reynolds averaging gives their exact generating polynomial.

For a vertex permutation of cycle type λ=(l_1,...,l_j), define
  B_λ(z)=product_i [(1+z^{l_i})^{floor((l_i−1)/2)} * (1−z^{l_i/2})^{[l_i even]}]
        * product_{i<j} (1+z^{lcm(l_i,l_j)})^{gcd(l_i,l_j)}.
The signed cycle factor is positive except for the orbit of antipodal edges inside an even vertex cycle, where the final move swaps endpoints and hence has sign minus. For edges between cycles, the orbit length is lcm and there are gcd orbits, all positive. Within a cycle, distance classes are invariant; non-antipodal edge orbits have full cycle length. A monomial fixed as a set consists of entire edge orbits, and its sign is the product of their signs. Thus its graded trace is precisely B_λ.

If z_λ=product_l l^{m_l}m_l!, then
    sum_k dim(V_k) z^k = sum_{λ partition n} B_λ(z)/z_λ.
This predicts every Markov multiplicity by partition enumeration, without enumerating tournament representatives. It refines the value at z=1 (A000568) into a spectral count. At z=-1 it is the converse fixed-class count, since complement acts by (-1)^k.

## Exact extreme eigenvalues

There is no invariant of degree one (an endpoint swap reverses sign). At degree two, disjoint edges are annihilated by swapping endpoints in one edge, but a two-edge wedge has positive stabilizer and contributes one independent orbit sum. Therefore the largest nonconstant eigenvalue is 1−4/m, multiplicity one, and the ordinary spectral gap is 4/m for every n≥3. It equals 2/n only at n=5.

At the other extreme, complementing an edge set transforms its signed monomial character by the sign character of the vertex permutation, since the product of all oriented edge coordinate signs changes by the inversion parity of the permutation. A possible invariant of degree m−k therefore corresponds to a signed edge-subset orbit of k edges whose stabilizer acts with vertex-permutation sign. If two vertices are isolated in the missing-edge graph, swapping them has sign minus but acts trivially on that edge subset, so no such invariant can exist. Hence k≥ceil((n−1)/2).

At equality the matching on 2 floor(n/2) vertices (and one isolate when n odd) has exactly the necessary sign character: swaps within matching edges are both negative, while permutations of matching components are even and act with net sign plus. When n is odd, this is the only possible support type at equality. When n is even the only alternative is one 2-edge path with all other edges disjoint and one isolate. Its two leaves may be swapped, an odd vertex permutation with net orientation sign plus, so that orbit is killed. Thus the least eigenvalue is exactly

    −1 + 2 floor(n/2)/m

with multiplicity one. The proof does not conflate orbit counting on labeled flips with simple edge count. It provides every power trace of the Markov matrix, not the simple adjacency spectrum.

## Exact replay through n=15

```js
function parts(n,min=1){if(!n)return [[]];let a=[];for(let k=min;k<=n;k++)for(let p of parts(n-k,k))a.push([k,...p]);return a}
const fact=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function spec(n){let m=n*(n-1)/2,out=Array(m+1).fill(0n),nf=fact(n);for(let p of parts(n)){let mult=new Map;for(let l of p)mult.set(l,(mult.get(l)||0)+1);let z=1n;for(let [l,c] of mult)z*=BigInt(l)**BigInt(c)*fact(c);let v=Array(m+1).fill(0n);v[0]=1n;let d=0;function add(k,s=1n){for(let i=d;i>=0;i--)v[i+k]+=s*v[i];d+=k}for(let i=0;i<p.length;i++){let l=p[i];for(let j=0;j<Math.floor((l-1)/2);j++)add(l);if(l%2===0)add(l/2,-1n);for(let j=0;j<i;j++){let g=gcd(l,p[j]);for(let k=0;k<g;k++)add(l*p[j]/g)}}if(d!==m)throw Error("degree");for(let k=0;k<=m;k++)out[k]+=nf/z*v[k]}return out.map(x=>{if(x%nf!==0n||x<0n)throw Error("bad coefficient");return x/nf})}
for(let n=3;n<=15;n++){let a=spec(n),m=n*(n-1)/2,k=a.findLastIndex(x=>x>0n);if(k!==m-Math.ceil((n-1)/2)||a[k]!==1n||a[1]!==0n||a[2]!==1n)throw Error("extreme");console.log({n,top:k,total:String(a.reduce((a,b)=>a+b,0n)),coeff:n<=7?a.map(String):undefined})}

```

The n=5 polynomial is 1+z²+z³+4z⁴+z⁵+3z⁶+z⁸, matching every S184 eigenvalue and correcting the extension. For n=6 it is 1+z²+z³+5z⁴+5z⁵+10z⁶+8z⁷+12z⁸+6z⁹+4z¹⁰+2z¹¹+z¹². This is a separate exact all-order result; simple edge count remains a different problem.
