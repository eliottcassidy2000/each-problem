# The first physical seven-side asynchronous join kills four exact cursor birth classes

This continues the [heptagon seam and predecessor-growth obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4fc56c4ed3b03b1633e48aefa893c68703b3f9b7) and the [cursor birth/merge barcode](https://github.com/eliottcassidy2000/each-problem/commit/94dbde55e1c38495fb4836ca74b6bf9ef6f33c79). It isolates an actual height-persistence death certificate, not a new low-k1 record estimate or a claim that every birth admits a short join.

Use the positive shortcut map T(x)=x/2 for even x and T(x)=(3x+1)/2 for odd x. The cursor carrier is the set of positive units v mod3 with v2(v)=0 mod6; for odd A its cursor parent divides 3A+1 by 2^r where r=1+((v2(3A+1)−1) mod6), and for even carrier vertices it divides by64. A cursor birth A>1 has

    A odd, A mod9 ∈ {1,4,5,7}, v2(3A+1) ≡ 1 mod6.

Call a **fresh asynchronous join** from such a birth a pair of positive shortcut paths T^d(A)=C=T^e(B), with d,e>=1, B an odd positive unit smaller than A, C odd, all of T^j(A)>A for 1<=j<=d, and the last incoming vertices of the two paths different. Its shortcut length is d+e. No prior forward descent is allowed on the A arm. The odd meeting condition ensures the displayed endpoint is a complete accelerated step (and hence belongs to the physical cursor carrier). The fresh last-edge condition excludes the artificial case of reversing the same incoming edge.

**Theorem.** For this exact class of joins, every length <=7 join has length 7, d=6,e=1 and forward shortcut parity word 111100, reverse arm parity word 1 (read from B to C). The birth classes admitting this join are precisely

    A ≡ 79,463,847,1103 mod1152.

For these classes the actual states are

    A → (3A+1)/2 → (9A+5)/4 → (27A+19)/8
      → (81A+65)/16 → (81A+65)/32 → C=(81A+65)/64
                                      ↑
                             B=(27A+11)/32 < A.

All six forward images are strictly larger than A. There is no prior meeting on the B arm, which has only one edge. For A=79 the seven-edge open heptagon is

    79 → 119 → 179 → 269 → 404 → 202 → 101 ← 67.

The accelerated exponents on the A arm are 1,1,1,3. All states in its accelerated description, and B, are odd units; the cursor thus uses four forward edges and one backward edge for the same join. The maximum height on that cursor path is (27A+19)/8, so its birth label dies by that height in the barcode, even though the actual forward arm has not yet crossed below A. These four arithmetic progressions have total density 4/1152=1/288 among positive integers, or asymptotic proportion (1/288)/(64/567)=63/2048 of the cursor births. The theorem does not say their labels die *first* at the displayed upper certificate.

## Proof and exact short-length exhaustion

For a shortcut parity word w=(b_1,...,b_d) in {0,1}^d, write s=sum b_i and

    T^d(x) = (3^s x+c_w)/2^d.

The constant starts at zero and updates c_j=3^(b_j)c_(j−1)+b_j 2^(j−1), so 0<=c_j<=3^j−2^j. Each word specifies a unique residue x mod2^d: this follows inductively as replacing x by x+2^d changes T^d(x) by the odd integer 3^s and hence switches the next parity. Consequently every odd word is enumerated by taking odd a in [1,2^d−1] and iterating from a.

If A>=1458 and a forward prefix j<=6 has 3^(s_j)<2^j, then T^j(A)<=A since c_j<=3^6−2^6=665. Equality of the powers is impossible when j>=1. Therefore every forward prefix for a possible join must satisfy 3^(s_j)>2^j.

For the forward word w of length d and other arm w' of length e, with odd counts s,t and constants c,c', equality of the meeting points gives

    B = [2^e(3^s A+c)−2^d c']/(2^d 3^t).

The condition B<A requires

    (2^e 3^s−2^d 3^t) A < 2^d c'−2^e c.

If the coefficient on the left is positive, being an integer it is >=1, whereas the right side is less than 2^d3^e<=1458 for d,e>=1,d+e<=7. Thus no such word at A>=1458. If the coefficient vanishes, the strict sign of the constant must be retained. If it is negative, B<A eventually.

Let a,b be the unique least positive odd residue representatives for the two words, and C_a=T^d(a),C_b=T^e(b). Their possible integer meeting points are exactly C=C_a mod3^s, C=C_b mod3^t. These are compatible iff C_a≡C_b mod3^min(s,t). All such C form C_0+3^max(s,t)h, where C_0 is whichever of C_a,C_b belongs to the larger exponent. For each C, the two starting integers are obtained by the affine reconstruction

    A=a+2^d(C−C_a)/3^s,
    B=b+2^e(C−C_b)/3^t.

The parity of C, the mod9 birth mask of A, and unit test of B depend only on h mod18. At d>=2 the prefix inequality already forces the first two parity bits to be 11, giving actual v2(3A+1)=1; at d=1 the odd meeting itself forces this. Different last incoming vertices are equivalent to different last parity bits because each shortcut target has at most one inverse with either parity.

The finite check below exhausts the 321 pairs of odd-start words with d+e<=7, retaining the constant sign in the equal-slope case. All computations are small exact integers. Only one word pair survives the 16 slope-and-fresh candidates and the simultaneous congruences. The returned four classes h mod18 reconstruct A modulo1152 as above. For completeness the same code exhausts the positive small births A<1458 directly and finds only five examples, all of the displayed family.

```js
function words(d){
  let out=[];
  for(let a=1;a<2**d;a+=2){
    let x=a,bits=[],s=0,c=0,ok=true;
    for(let j=1;j<=d;j++){
      let b=x%2;bits.push(b);s+=b;
      x=b?(3*x+1)/2:x/2;c=b?3*c+2**(j-1):c;
      if(3**s<=2**j)ok=false;
    }
    out.push({a,C:x,s,c,bits,ok});
  }
  return out;
}
const birthResidue=x=>[1,4,5,7].includes((x%9+9)%9);
let pairs=0,eligible=0,sols=[];
for(let L=2;L<=7;L++)for(let d=1;d<L;d++){
  let e=L-d;
  for(let A of words(d))for(let B of words(e)){
    pairs++;
    if(!A.ok||A.bits.at(-1)===B.bits.at(-1))continue;
    let p=3**A.s*2**e-3**B.s*2**d;
    if(p>0||p===0&&2**e*A.c>=2**d*B.c)continue;
    eligible++;
    if((A.C-B.C)%3**Math.min(A.s,B.s))continue;
    let C0=A.s>=B.s?A.C:B.C,step=3**Math.max(A.s,B.s),classes=[];
    for(let h=0;h<18;h++){
      let C=C0+step*h;
      let x=A.a+2**d*(C-A.C)/3**A.s;
      let y=B.a+2**e*(C-B.C)/3**B.s;
      if(C%2===1&&birthResidue(x)&&y%3)classes.push([h,x,y]);
    }
    if(classes.length)sols.push([L,d,e,A.bits.join(""),B.bits.join(""),classes]);
  }
}
if(pairs!==321||eligible!==16||
  JSON.stringify(sols)!==JSON.stringify([[7,6,1,"111100","1",
    [[1,79,67],[7,463,391],[13,847,715],[17,1103,931]]]]))throw Error("word bank");

const T=x=>x%2?(3*x+1)/2:x/2;
const inv=v=>[2*v,...(v%3===2?[(2*v-1)/3]:[])];
function val2(x){let k=0;while(x%2===0){x/=2;k++}return k;}
let finite=[],checks=0;
for(let A=3;A<1458;A+=2)if(birthResidue(A)&&val2(3*A+1)%6===1){
  let y=A;
  for(let d=1;d<=6;d++){
    let last=y;y=T(y);
    if(y<=A)break;
    if(y%2===0)continue;
    let layer=inv(y).filter(x=>x!==last);
    for(let e=1;e<=7-d;e++){
      checks+=layer.length;
      for(let B of layer)if(B<A&&B%2&&B%3)finite.push([A,B,d,e]);
      layer=layer.flatMap(inv);
    }
  }
}
if(checks!==3764||JSON.stringify(finite)!==JSON.stringify(
 [[79,67,6,1],[463,391,6,1],[847,715,6,1],[1103,931,6,1],[1231,1039,6,1]]
))throw Error("small positive bank");
```

Substitution of the surviving word gives C=(81A+65)/64 and B=(27A+11)/32. The odd-C condition is exactly A=79 mod128; B is automatically an odd unit. The compatible h classes above give A=79,463,847,1103 mod1152, because increasing h by18 increases A by1152; all admissible positive A exceed 3. The inequalities C>A and B<A are immediate; the other forward states also exceed A. The accelerated maximum (27A+19)/8 and cursor-birth density then follow.

In particular, the seven-sided geometric obstruction is not merely a forbidden loop: its open signed counterpart is the earliest fresh two-arm join in this physical class. This supplies concrete barcode deaths for an infinite positive-density stratum without conflating first forward descent with component merging. It does not handle longer join words, even meeting points, or all cursor births, and does not imply Collatz convergence.