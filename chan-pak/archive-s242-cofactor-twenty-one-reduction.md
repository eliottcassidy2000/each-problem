# The 21-cofactor obstruction reduces to one physical gadget ratio

Source: [math Session 242, normalized proper-graft obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session242_congruent_descent_20261110/exception/PROOF.md). Its unconditional exclusion is for cofactor seven. At 21, one can reduce the entire problem to a precise gadget test without assuming that numerical normalization is physical.

Let h=H/g, q=Q/g, g=gcd(H,Q), and retain the archived nonsink source variables D,E,U,d and f=U−D−d+E. The normalized equation is
    21=hd+q(D−E)+(q−h)f.
A singleton gadget gives an actual tournament count 21 and is excluded. Otherwise q is divisible by four, gcd(h,q)=1, h is positive odd, q≥2h, and h+q≤21. The sharper size bound q/h≥n+1 for gadget order n eliminates h≥3: then q/h≤6, and checking the odd h values 3,5,7 against q≤21−h and q/h≥n+1 confines n to at most five. For h=3, order five would require q≥18, but no q divisible by four lies in [18,18]; hence n≤4. For h=5 or 7 the same ratio gives n≤2. In the h=3 case, a gadget on at most four vertices has H∈{1,3,5}; only H=3 could normalize to h=3. Such a tournament is a triangle, with optional singleton padding. The triangle has Q=12, and adding a singleton doubles Q, so it cannot have h=3 after normalization. These small assertions follow from the four tournament types on four vertices and the product laws for covers. Thus h=1.

For h=1, if q=4 or 8 the normalized pair is realized by a transitive gadget of order two or three, so Session 242's physical replacement gives the forbidden full count 21. If q≥12, then D−E≥2 whenever D≥3 and the right side is already ≥25. Hence D=d=1 and E=0; f is nonnegative and even, so any f≥2 gives at least 1+q+2(q−1)>21. Thus f=0 and q=20. Conversely any physical gadget with Q=20H has (h,q)=(1,20), and grafting it onto the source-rooted edge (D,E,U,d)=(1,0,2,1) gives N=21H. We obtain the exact equivalence:

    a proper graft has normalized cofactor 21
    iff there exists a nonempty tournament with Q/H=20.

The proof neither supplies nor excludes that gadget. It says what the seven-cofactor method leaves unresolved at 21, not that the full path count 21 is possible.
