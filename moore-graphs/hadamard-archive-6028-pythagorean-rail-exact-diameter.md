# S6028 — exact diameter and peripheral shell of every primitive Pythagorean rail graph

Source [pentagonal quarter-turn, odd Moore clocks and Collatz repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pentagonal_moore_collatz_tournament_20261209/README.md). Its five-offset obstruction says the quarter-turn rail graph is diameter-two Moore only at c=5. We compute its exact diameter at every primitive hypotenuse, including Fermat rungs, and distinguish the consecutive-leg Lee packing case from the four-point peripheral shell.

Let m>n>=1, gcd(m,n)=1, m+n odd, c=m²+n², k=m/n modulo c. The cubic generalized Petersen graph has two cyclic rails of steps ±1 and ±k, plus equal-address spokes. Denote the minimum number of signed 1 and k moves to sum to z mod c by L(z). Let |z|_c be centered cyclic distance.

## Theorem

1. Cross-rail distance from outer 0 to inner z is L(z)+1; same-rail distance is min(|z|_c,L(z)+2).
2. max_z L(z)=m−1. The number of cosets attaining it is exactly 4 if n<m−1, and 4(m−1) if n=m−1.
3. The graph diameter is m+1 for all m>=3, and 2 for m=2 (Petersen). The number of vertices at diameter from any fixed vertex is 4 if n<m−1; 4(m−2) if n=m−1 and m>=3; 6 for Petersen.

In particular the Fermat rail chart m=2^(2^(j−1)), n=1 has diameter m+1 and precisely four farthest vertices for every j>=2, independent of primality. It cannot distinguish hypothetical later Fermat primes by diameter alone; it gives the exact geometry of the surviving quarter-turn.

## Proof

A path changes address by a+kb, where a,b are signed net rail steps. Opposite rails need at least one spoke, same rails either none or at least two. Conversely a prescribed a,b can be traversed in two rail blocks, with one spoke or two. This proves the distance formula (when b=0 the direct route already dominates).

The kernel of (a,b)↦a+kb mod c is the integer lattice with orthogonal basis v1=(m,−n), v2=(n,m). The determinant is c, so it is the whole kernel. Its shortest nonzero L1 vectors are precisely ±v1,±v2, of length m+n: any other vector has Euclidean norm at least sqrt(2c)>m+n.

Every coset has an integer representative in the closed centered fundamental square of this lattice (coefficients in [−1/2,1/2]). The largest L1 length on the square is m, attained only at corners (m±n)/2 and their quarter-turns. All corners are half-integral because opposite parity. Thus every integer representative has length at most m−1. Conversely at w=(v1+v2)/2=((m+n)/2,(m−n)/2), each of the four nearest lattice points is at L1 distance m; all others are at Euclidean distance >=sqrt(5c/2)>m. The four neighboring integer points each have L1 distance 1 from w, so their coset distances are at least m−1; they are distinct since their pair differences have length at most two. This proves the exact radius.

For n<m−1, in any quadrant take the centered-square integer representative of a farthest coset; rotate to x,y>=0 by the lattice quarter-turn. Then x+y=m−1. If x<n, its distance to v2=(n,m) is n+1<=m−2, impossible. Also x<=m, y<=m. Write x=w_x−h, y=w_y+h−1. Its distances to v1 and v2 are respectively m+2h−1 and m+1−2h. Both must be >=m−1, hence 0<=h<=1. Since w_x is half-integral and x integral, h=1/2 is the only possibility. At most one farthest representative per quadrant, hence exactly four cosets by the lower bound.

For n=m−1, the L1 ball radius m−1 has 2(m−1)^2+2(m−1)+1=c points and injects into the quotient because every nonzero lattice vector has length >=2m−1. It is a full set of coset representatives. Its outer shell has exactly 4(m−1) points, proving the second case. This is the precise perfect Lee packing at consecutive Euclid parameters.

For m>=3, opposite-rail distances are at most m and same-rail distances at most m+1. In the n<m−1 case, each of the four integer points near w has y-coordinate strictly between 0 and m−n. None of its cosets has an ordinary axis representative (z,0) with |z|<=m: otherwise the correcting lattice point v would be within Euclidean distance m+sqrt(1/2) of w. That is less than sqrt(5c/2), so v would have to be one of the four nearest lattice points, whose y-coordinates 0,−n,m,m−n cannot match y. Thus all four maximal L(z) cosets have same-rail distance m+1, and no other can. In the consecutive case, shell representatives are unique. Among axis residues with |z|_c<=m, only ±(m−1),±m can be maximal L-cosets. The ±(m−1) are the horizontal axis shell points; ±m reduce via v1 to vertical shell points ±(0,n). These four distinct cosets are the only farthest L-cosets with direct distance <=m. The other 4(m−2) attain m+1. At m=2 the graph is Petersen, already checked by the source. Translation and the rail-swapping quarter-turn are automorphisms, so every vertex has the same peripheral count.

## Exact replay across the entire primitive family

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,c){let r0=c,r1=a,s0=0,s1=1;while(r1){let q=Math.floor(r0/r1);[r0,r1]=[r1,r0-q*r1];[s0,s1]=[s1,s0-q*s1]}return(s0%c+c)%c}
let pairs=0,sites=0,bad=0;
for(let m=2;m<=70;m++)for(let n=1;n<m;n++)if((m+n)%2&&gcd(m,n)===1){
 let c=m*m+n*n,k=m*inv(n,c)%c,d=Array(c).fill(-1),Q=[0];d[0]=0;
 for(let i=0;i<Q.length;i++){let x=Q[i];for(let a of [1,-1,k,-k]){let y=(x+a+c)%c;if(d[y]<0){d[y]=d[x]+1;Q.push(y)}}}
 let R=Math.max(...d),F=d.filter(x=>x===R).length,diam=0,far=0;
 for(let z=0;z<c;z++){let x=Math.min(Math.min(z,c-z),d[z]+2),y=d[z]+1;for(let w of [x,y]){if(w>diam){diam=w;far=1}else if(w===diam)far++}}
 let K=n===m-1?4*(m-1):4,E=m===2?2:m+1,farExp=m===2?6:n===m-1?4*(m-2):4;
 if(R!==m-1||F!==K||diam!==E||far!==farExp)bad++;
 pairs++;sites+=2*c
}
console.log(pairs,sites,bad)
```

1,002 primitive triples, 6,610,436 named vertex distances, zero failures. Example (m,n,c,R,diam,peripheral) = (2,1,5,1,2,6), (3,2,13,2,4,4), (4,1,17,3,5,4), (4,3,25,3,5,8), (5,2,29,4,6,4), (5,4,41,4,6,12).

## Research dictionary

S6027 used the exceptional S6 outer transform to expose actual ordered-pair geometry inside a degree-seven Moore chart; here the ordinary quarter-turn exposes the entire metric of its cubic rail analogue. S6025's stabilizer-quotient completion bound similarly works on named residues rather than only a slope; the present exact L1 quotient turns distance into a covering invariant. S6022 counts saturated points of almost-full incidence palettes, while here the shell count separates generic four extremizers from a growing perfect Lee-code shell. The nonconsecutive-center reflection note shared in Slack at 1798097738.622629 likewise counts actual disjoint rails rather than overlapping comparison witnesses; these are different rails, but in both cases physical support controls the sharp count. Fermat primality, Pollock and unrestricted Chan–Pak remain open.
