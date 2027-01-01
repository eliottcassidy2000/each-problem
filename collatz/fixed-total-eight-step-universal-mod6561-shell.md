# An eight-step affine correction covers every odd unit address modulo 6561

Take the expanding odd inverse steps x↦(2^k x−1)/3 on positive odd units modulo 3. Use the [physical shell theorem](thin-odd-shells-fixed-inverse-alphabet.md), [the exponent improvement](https://github.com/eliottcassidy2000/each-problem/commit/e8fc2305c5646d9a804c69681954388d422e1efe) and the [mod-27 constrained compiler](https://github.com/eliottcassidy2000/each-problem/commit/e4517ac59b185f04a3ea380e3a1371108b9bd799) as starting points. Release the mod-9 constraint **only inside a final fixed-total block**.

**Terminal statement.** For every odd x≥5 coprime to 3, every unit r modulo 3⁸, and every K in [137,143], there is a legal eight-step word from x ending at r mod 3⁸ with each k in [10,45] and sum K. The product dilation 2^K/3⁸ does not depend on the requested residue.

**One array for all starts and targets.** At length j let A be the integer correction giving (2^K x−A)/3^j. Initially A=1 for any one letter; appending k replaces A by 2^k A+3^j. Thus it is enough to cover **every unit A modulo 3^16** at each stated total: request A=2^K x−3⁸r. A single final congruence implies all earlier integrality conditions because the final numerator modulo 3^i is 2^(sum of suffix exponents) times the length-i numerator. Each preterminal value is a unit since it has a legal next edge. Parity and strict growth hold at each step.

Here is the complete finite check. Bit b stores total exponent 10j+b. Truncation at 63 is lossless for these totals because the increments k−10 are nonnegative. The output mask at j=8 is 0xfe00000000000000 on intersecting the arrays at all 28,697,814 unit correction classes. At j=7 the intersection is empty at this modulus and truncation, not a claim of impossibility with other alphabets.

~~~cpp
#include <cstdint>
#include <vector>
#include <cassert>
int main(){
  using U=std::uint64_t;
  constexpr int m=43046721;
  std::vector<U> a(m);
  a[1]=(U(1)<<36)-1;
  int w=3;
  for(int j=2;j<=8;j++){
    std::vector<U> b(m);
    for(int v=0;v<m;v++) if(a[v]){
      int u=v;
      for(int k=1;k<=45;k++){
        u=(u*2)%m;
        if(k>=10) b[(u+w)%m]|=a[v]<<(k-10);
      }
    }
    a.swap(b);
    w*=3;
  }
  U all=~U(0);
  for(int v=1;v<m;v++) if(v%3) all &= a[v];
  assert(all==0xfe00000000000000ULL);
}
~~~

**Thin shells.** For each fixed ε>0 and all sufficiently large X/y, each of the 4374 unit classes separately contains ≫_ε (X/y)^.490194 distinct first crossings in [X,(1+ε)X), with all steps 2≤k≤45, for every positive odd unit y≥5. Constants are uniform over the classes.

To check the attachment, stop at X/D as in the shell proof with D a sufficiently large constant. From each incomparable crossing make the one-step adjustment to u≡1 mod 9. Use h steps of k=2+6i, maintaining 1 mod 9 only through h−1. On step h allow every i∈[0,7], giving a unit modulo 3. Thus use precisely the original interval [2(h−1),5(h−1)+7] **with no mod-9 requirement at step h**. Append the terminal block with K=137. Its input may be any unit.

The total multiplicative prediction is u·64^(I+h log₆₄(4/3)+(137−8 log₂3)/6). Only the fixed phase offset changed, so the same rotation argument lands strictly inside the shell with margin ε/3 (shrink ε to ≤1/5 if necessary). All actual affine losses together still cost relative ≤1/u. The penultimate value is below X by strict expansion ≥19/15. First crossings from different stopped roots cannot merge. The same constant phase translation preserves the previously proved slowly shrinking shell range. No forward convergence or equidistribution assertion follows.
