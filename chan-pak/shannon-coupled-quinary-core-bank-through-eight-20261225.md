# Four-site quinary core: coupled-mask exact residue coverage through eight digits

The [minimum fixed-V bank](https://github.com/eliottcassidy2000/each-problem/commit/eef599d90912e4bd86593aea03c16aa359093bfb) requires five singleton pads per H=5 core (W=1024). This is a statement about keeping V fixed, not about all physical masks. Allow U,V,D,L,R to vary together, and the bare four-site core of H=5,W=32 covers all residues modulo 5^r for **every tested r=1,...,8**, using only 4r+3 vertices with singleton brackets and root. Its absolute height is <4·32^r. This is a finite constructive improvement: the effective height exponent is log_5(32)=2.15338... rather than log_5(1024)=4.30677... within the checked rungs. There is no all-r proof or exact target-height selection.

## Exact ordered composition and the physical board

Use the strong four-site tournament with upper-triangle bits mask 4 (lexicographic pairs i<j, one means i→j). The contact mask b=0,...,15 selects the vertices beaten by the root. Let each old block have unrestricted count h and ordered path split W; U,V denote one-contact split stocks through first-post/last-pre respectively, L,R whole-block endpoint contacts, D both contacts in one block. The profiles for b=0..15 are (U,V,L,R,D):
```
0 27 5 0 0
5 20 4 1 4
6 18 3 1 5
11 11 2 2 5
9 21 4 2 7
14 14 3 3 9
15 12 2 3 6
20 5 1 4 4
7 22 4 1 6
12 15 3 2 6
13 13 2 2 9
18 6 1 3 5
16 16 3 3 9
21 9 2 4 7
22 7 1 4 6
27 0 0 5 0
```
All have h=5,W=32. Form ordered concatenation of r such cores; cross arcs forward. Add a first ordinary singleton beaten by root, then a last ordinary singleton beating root; cross arcs still forward. This is strong: the root reaches the first old vertex, each old vertex reaches the last, and the last reaches root. Every word of masks defines a physical tournament.

For concatenating two blocks a,b, partition paths at the root and distinguish which block contains first post-root and last pre-root contact:
```
h=h_a h_b, W=W_a W_b,
U=U_a W_b+h_a U_b,    V=W_a V_b+V_a h_b,
L=h_a L_b, R=R_a h_b,
D=D_a h_b+h_a D_b+U_a V_b+L_a R_b.
```
The last term represents the adjacent whole-block contacts (all pre on a, all post on b), which is distinct from the overlapping split U_a V_b. For the bracketed physical board H=W+U+V+D+2h (the final 2h accounts for the empty root side). Thus H is always positive odd. Since U,V≤W−h and D≤W−2h by excluding the respective empty-side splits, H≤4W−2h <4W. This establishes the claimed all-word height bound, not merely an observed mean.

## Checked finite coverage

For r=1..5 exhaust all 16^r words. Minimum multiplicities across the 5^r residues are 1,3,15,62,242, respectively; maxima 6,20,60,209,852. Exactly 1,118,480 words were checked across these five rungs.
For r=6,7,8, use deterministic 32-bit xorshift starting at hex 8af331df independently at each rung. Read the first r low-to-high nibbles of every new state as the word, and store the first word for each H mod 5^r. Stop only when every residue has a witness:
```
r=6: 15625/15625 in 173962 words
r=7: 78125/78125 in 897330 words
r=8: 390625/390625 in 6223625 words
```
This is a verified covering certificate via search; it is not a probabilistic claim. 304 independent full-board Hamilton subset-DP checks (all r≤2, 32 words at r=3) verify the recurrence. At r=8 all heights fit exact JS integers; maximum sampled height 4385458695729 <4·32^8. A 35-vertex board can therefore cover any residue modulo 390625 with no nine-site padded digit stock.

### Reproduction

```js
let P=[[0,27,5,0,0],[5,20,4,1,4],[6,18,3,1,5],[11,11,2,2,5],
 [9,21,4,2,7],[14,14,3,3,9],[15,12,2,3,6],[20,5,1,4,4],
 [7,22,4,1,6],[12,15,3,2,6],[13,13,2,2,9],[18,6,1,3,5],
 [16,16,3,3,9],[21,9,2,4,7],[22,7,1,4,6],[27,0,0,5,0]];
function H(word,r){
 let h=1,w=1,U=0,V=0,D=0,L=0,R=0;
 for(let i=0;i<r;i++){
  let [u,v,l,q,d]=P[(word>>>(4*i))&15];
  D=5*D+h*d+U*v+L*q; U=32*U+h*u; V=w*v+5*V;
  L=h*l; R=i===0?q:5*R; h*=5; w*=32;
 }
 return w+U+V+D+2*h;
}
for(let r=1;r<=8;r++){
 let m=5**r,seen=new Uint32Array(m),cnt=0,seed=0x8af331df,tries=0;
 if(r<=5){for(let x=0;x<16**r;x++)seen[H(x,r)%m]++;
  if(seen.some(x=>!x))throw Error("miss");
  console.log(r,Math.min(...seen),Math.max(...seen));
 }else{
  while(cnt<m){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;
   let a=H(seed,r)%m;if(!seen[a]){seen[a]=tries+1;cnt++}tries++;
   if(tries>25000000)throw Error("budget");
  }console.log(r,cnt,tries);
 }
}
```

## What still needs proof

Fixing V is sufficient for triangular lifting but costs excessive physical height. Here V moves with U; mirror interactions can change digits on both sides. The missing proof is an all-r lift preserving enough earlier digits without returning to the fixed-V tariff. The split-stock recurrence exposes precisely the contact states to keep (U,V,L,R,D); full residue count is not equality to a requested absolute height. Compare the [one-side regular-language impossibility for literal projective heights](https://github.com/eliottcassidy2000/each-problem/commit/ca4c0589b3c53f1cee921e32d7e10797025d02a6) and [peer full CRT lane law](https://app.slack.com/archives/C0CR5PHT4LR/p1798197575823679): neither is contradicted by finite improved modular coverage.
