# Strong renewable two-apex padding preserves +2 and escapes the ternary wall

Use a transitive shore, with each letter z in {0,1,2,3} containing the two bits indicating whether apex x and apex y beat that shore site. Fix y->x. The two strong founders w=1000 and v=1010 have H=17 and 19, respectively, and differ by one x-contact. (The cycle through x, first shore site, all remaining shore sites, y, x proves strength.) For k>=0 pad both with 1^k on the left and 2^k on the right. New left vertices can be reached from x and reach the old shore; new right vertices are reached from the old shore and can reach x, so both tournaments remain strong. Set X=2^k. Their exact counts are

H(1^k w 2^k) = 32X^2-18X+3,
H(1^k v 2^k) = 32X^2-18X+5.

The signed gap is exactly 2 at every even order 6+2k, and neither count is ever divisible by 3 (they are 2 and 1 mod 3). This is a renewable strong construction descended from an actual twin-prime founder, not an assertion that every member remains a twin-prime pair.

The preceding even-shore L=8 extension bank has two more renewable strong rails with y->x and the same padding:

10123332 -> 10133332: H=512X^2-408X+83 -> H-2.
13322332 -> 13332332: H=512X^2-360X+65 -> H-2.

Both preserve the favorable ternary class as well. These founders have H=187/185 and 217/215, grades not prime pairs. They belong to the same earlier 16-extension bank.

## Finite exact proof of all orders

For a Hamilton path, fix the order of the two apices. Each shore vertex belongs to one of three increasing runs (before first apex, between apices, after last). For each of the first two runs a state is 0 empty, 1 nonempty with last site beating the next apex, 2 nonempty with last site not beating the next apex. The last run state is empty/nonempty. There are 18 states. Upon scanning a shore letter, assign it to one of these three runs. If the middle or last run is empty, its new first site must be beaten by the corresponding preceding apex. The first slot's first site is unrestricted. At the end, the first run cannot have flag 2; the middle run must have flag 1 or be empty if the ordered apex arc is present. Sum both apex orders.

Each letter is thus a fixed integer 18×18 matrix M_z for a chosen apex order. For a fixed core, total H after padding k is a linear functional of M_2^k M_core M_1^k. Vectorization makes this a matrix-power sequence of dimension at most 18^2=324; the two apex orders have combined dimension at most 648. Subtracting A4^k+B2^k+C adds at most 3 dimensions. By Cayley–Hamilton, checking k=0..650 certifies the exact equality at every k. The following exact integer program checks all six formulas (3,906 evaluations); it is a finite proof, not asymptotic curve fitting.

```js
function count(w,xy) {
 let total=0n;
 for(let rev=0;rev<2;rev++){
  const x=rev?1:0,y=1-x;
  let d=Array(18).fill(0n);d[0]=1n;
  for(let z of w){
   let e=Array(18).fill(0n),a=z>>x&1,b=z>>y&1;
   for(let st=0;st<18;st++){
    let c=d[st];if(!c)continue;
    let u=Math.floor(st/6),v=Math.floor(st/2)%3,t=st%2;
    let nu=a?2:1,nv=b?2:1;
    e[nu*6+v*2+t]+=c;
    if(v||a)e[u*6+nv*2+t]+=c;
    if(t||b)e[u*6+v*2+1]+=c;
   }d=e;
  }
  for(let u of [0,1])for(let v of ((xy!==!!rev)?[0,1]:[1]))for(let t of [0,1])total+=d[u*6+v*2+t];
 }return total;
}
for(let [w,v,A,B,C,d] of [
 ["1000","1010",32n,-18n,3n,2n],
 ["10123332","10133332",512n,-408n,83n,-2n],
 ["13322332","13332332",512n,-360n,65n,-2n]
]) {
 let a=[...w].map(Number),b=[...v].map(Number);
 for(let k=0;k<651;k++){
  let X=1n<<BigInt(k),h=A*X*X+B*X+C;
  if(count(a,false)!==h||count(b,false)!==h+d)throw Error("formula");
  a=[1,...a,2];b=[1,...b,2];
 }
}
```

A bounded negative test on the original three L=8 twin-prime founders: among 11907 paired padding choices with nonempty left/right blocks of lengths <=3, leftmost letter nonzero, rightmost letter not 3 (these conditions are necessary for strength), none even preserve the signed gap at the first new rung. Only one preserves absolute gap two: on the 2999/3001 founder left 130 and right 32 give 159297/159295, with lower-side count divisible by 3, then 12216225/12241807 at the second repeated rung. The original founders' arbitrary renewable padding remains undecided. The smaller twin-prime founder above solves a nearby constructive problem exactly, with no claim about infinite twin primes or unrestricted Chan–Pak.
