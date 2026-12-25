# Transfer 411 — Joint parity character for every marked vertex subset, including even orders

Source [Opus S35](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061). The archive proves the singleton-position character at odd n and asks for higher Fourier degrees. A more general joint marked formula works for every n, every Walsh character, and any subset of marked vertices. It also explains exactly when an odd-length forest run survives.

For R subset of tournament vertices define Y_R(T)=sum_{directed Hamilton P} (-1)^(sum_{v in R} pos_P(v)), with positions zero-based. On the uniform Boolean tournament arc space, let S be the edge set of a Walsh character (canonical upper-triangle sign variables). Expand each directed path indicator as product of (1+signed arc)/2. Then 2^(n-1) times the Fourier coefficient is a weighted sum over permutations in which all edges of S are consecutive. If S is not a linear forest (including isolated sites) this is zero.

Suppose the forest consists of b path blocks, with lengths l_i in edges (isolated sites l_i=0), r nontrivial blocks, and mark counts m_i=|R intersect block_i|. Fix a direction for each block and let epsilon be the product of its signed edge directions relative to canonical arc signs, times (-1) raised to the sum of local positions of all the marks in the oriented blocks.

Reversal of a block changes the edge sign by (-1)^l_i and local mark sign by (-1)^(l_i*m_i); thus the reversal sum vanishes whenever an odd l_i has even m_i. Otherwise it supplies a factor 2 per nontrivial block and epsilon is orientation-independent.

## The two clocks

Write o for the number of odd-size blocks (even l_i), e for the number of even-size blocks (odd l_i), b=o+e. All e even-size blocks have odd mark count in the surviving case. Let q count odd-size blocks with odd mark count.

The starting parity of a block is exactly the number of preceding odd-size blocks modulo 2. Among the o odd-size blocks, q odd-marked ranks are a uniform q-subset of 0,...,o-1. The sign average is
 A(o,q)=[z^q](1+z)^ceil(o/2)(1-z)^floor(o/2) / binom(o,q).

The e even-size blocks are all odd-marked and do not advance parity. Conditional on an order of the odd-size blocks, distribute these blocks in o+1 gaps. The gap occupancies are uniform weak compositions of e, since every occupancy pattern has e! orders of the named even-size blocks. Gap g has sign (-1)^g per block. The average is
 B(o,e)=[z^e](1-z)^(-floor(o/2)-1)(1+z)^(-ceil(o/2)) / binom(o+e,e).
The gap clock and odd-block rank clock are independent. Consequently the exact Fourier coefficient is
  hat Y_R(S)=2^(r-(n-1)) b! epsilon A(o,q) B(o,e)
when the forest and reversal condition hold, zero otherwise. Empty and singleton block cases are included.

## Consequences
For R empty, every l_i must be even, A=B=1, recovering Hamilton Walsh coefficients. For one marked vertex and odd n, surviving odd-length blocks would require e=1, but o is odd and the gap GF is (1-z^2)^(-(o+1)/2), whose odd coefficients vanish. Thus only even runs survive. Then b=o is odd and A(o,1)=1/o. The sole local mark sign is precisely the parity of the marked vertex's distance in its even-length path block. This proves the entire archived odd-order PCD, not just degree two.

At even n with one mark, the all-even forest vanishes because A(o,1)=0. The only surviving shape has one odd-length block containing the mark, all other lengths even. There A=1 and B(o,1)=1/(o+1); the local sign couples to the odd block's orientation. So the even-order diagonal character is supported on a *different* family of forests, rather than a vacuous zero trace.

For general marks and odd n, e must be even; a pair of odd-run blocks can survive if each contains an odd number of marks. If all runs even, two marked sites in the same block give local sign product with no rank penalty; two marks in different blocks give A(o,2)=-1/o for odd o and -1/(o-1) for even o. These are joint parity correlations that cannot be inferred from the one-vertex marginal.

## Replay
The following exact permutation-side sum is 2^(n-1) times the coefficient. Checked 500 random marked path forests at n=3..7 against full permutation enumeration, all agree. This avoids fitting Walsh coefficients on tournament samples.
```js
function fact(n){let p=1;for(let i=2;i<=n;i++)p*=i;return p}
function choose(n,k){if(k<0||k>n)return 0;return fact(n)/(fact(k)*fact(n-k))}
function coeff(n,blocks,mark){
let o=0,e=0,q=0,sg=1,r=0;
for(let b of blocks){let l=b.length-1,c=0;if(l)r++;
for(let i=0;i<l;i++)if(b[i]>b[i+1])sg=-sg;
for(let i=0;i<b.length;i++)if(mark>>b[i]&1){c++;if(i%2)sg=-sg}
if(l%2){if(c%2===0)return 0;e++}else{o++;q+=c%2}
}
let A=0;for(let i=0;i<=q;i++)A+=(-1)**i*choose(Math.floor(o/2),i)*choose(Math.ceil(o/2),q-i);A/=choose(o,q);
let gp=Math.floor(o/2)+1,gm=Math.ceil(o/2),B=0;
for(let i=0;i<=e;i++){let b=gm?choose(gm+i-1,i):+(i===0);B+=(-1)**i*b*choose(gp+e-i-1,e-i)}
B/=choose(o+e,e);
return sg*2**r*fact(o+e)*A*B;
}
function brute(n,blocks,mark,perms){let edges=[];for(let b of blocks)for(let i=0;i+1<b.length;i++)edges.push([b[i],b[i+1]]);
let sum=0;for(let p of perms){let pos=Array(n);for(let i=0;i<n;i++)pos[p[i]]=i;let sg=1,ok=true;for(let [a,b] of edges){if(Math.abs(pos[a]-pos[b])!==1){ok=false;break}let f=pos[a]<pos[b]?a<b:b<a;if(!f)sg=-sg}
if(!ok)continue;for(let i=0;i<n;i++)if(mark>>i&1&&pos[i]%2)sg=-sg;sum+=sg}return sum}

function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
let n=7,blocks=[[0,2,1],[3,4],[5,6]],mark=0b0101101;
console.log(coeff(n,blocks,mark),brute(n,blocks,mark,perms(Array.from({length:n},(_,i)=>i))));
```

No universal Hamilton-extremality or conditional independence of physical path parity indicators is asserted. The independence above is in the contracted permutation-block Fourier calculation.

Archive lenses: [annular braid shift symmetry](https://github.com/eliottcassidy2000/math/commit/d073e6caf382cf937be72fef6c9a02e8988aee27), [distinct-frequency cover limitation](https://github.com/eliottcassidy2000/math/commit/8d35135519bb19640d21b660f76697356c3d1043), [toral nullcone constant-term criterion](https://github.com/eliottcassidy2000/math/commit/187fcda5bc19f5fcdf871f1643212f2a92b935f4). These distinguish the rank parity action from physical positions, the finite range from the exact criterion, and coefficient extraction from an aggregate moment. The peer's [two-sided mechanical-word transfer](https://github.com/eliottcassidy2000/each-problem/commit/f42b63af380973bd9d36ab8e63bb9abe13f1ac07) retains the entering/leaving port probabilities; our two clocks likewise keep separate actual mark registers, with no claim about a physical Collatz orbit.
