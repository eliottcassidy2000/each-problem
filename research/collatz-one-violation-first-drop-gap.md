# One forbidden affine move beats ordinary first-drop time by an unbounded amount

This is a first-drop result on actual positive integers, not a convergence theorem or an exact-endpoint comparison. Raw steps are A(x)=3x+1 and H(x)=x/2, with ordinary parity legality for both. Relaxation allows A at even input. Motivated by https://github.com/eliottcassidy2000/each-problem/commit/98a6c1d849a3e08b59ea943ed6ba5733c17cc76f (odd-move cost to a specified endpoint), and the earlier positive lift of the negative 110 cycle.

For any k>=12, put J=2k+20 and choose any positive m satisfying
    9^(k+1)m = 41 mod 2^J .
The coefficient is odd so there is precisely one residue; it gives m=1 mod 8. Put x=8^k m-5 and y=9^k m-5. The ordinary orbit and the paid path have a common 5k-step ascent to y: whenever u=3 mod 8 the shortcut block 110 sends u+5 to 9(u+5)/8, so repeat it k times. All three shortcut outputs within each block exceed the input, and the two unhalved intermediate odd images are larger still. At y, y=4 mod 8, y/4>x (since y/x>(9/8)^k and (9/8)^12>4), and 9y+4 is divisible by 2^J.

Paid route after y: use A twice, then halve until below x. The first A is the only illegal move, since y even and A(y) odd. It first falls below x after 2+h raw steps, where h is the least integer with (9y+4)/2^h<x. There are enough exact halvings: y/x<=2(9/8)^k and J=2k+20.

Ordinary route after y: H H A H A H, reaching z=1+(9y+4)/16. Both A steps are legal: y/4 is odd and (3y/4+1)/2 is odd, the latter by y/4=-1/9 mod 4. The first six steps do not drop below x, since y/4>x and the four subsequent values exceed y/4. At z=1+v, with v divisible by 2^(J-4), each full ordinary block AHH sends v to 3v/4 while 4 divides v. The two intermediate states exceed the current block input, so the first drop happens exactly after 6+3r raw steps, where r is least with 1+(9y+4)(3/4)^r/16<x. The exact blocks are available through r: J-4>=2k and r<=k, because (9y+4)/x <=19(9/8)^k and 1+(19/16)x(27/32)^k<x for k>=12.

Consequently the exhibited one-payment path reaches first drop sooner by
    (6+3r)-(2+h)
    = k log(9/8) [3/log(4/3) - 1/log(2)] + O(1)
    = 1.0583375... k + O(1)
uniformly over all positive m in the class. This is a lower bound on the advantage of the optimal one-payment path, not a claim that this path is optimal.

Literal replay for the least positive m at each k=12..100 gave extra ordinary times 7,18,49,100 at k=12,20,50,100 respectively. The examples use a common genuinely ascending prefix. In contrast a word beginning with a pure A-run followed by at least two exact halvings cannot have a long ordinary first-drop from its own starting seed: A² acts trivially mod 4; even run length forces start 0 mod 4 and odd length forces start 1 mod 4, giving immediate halving or AHH for x>1.
