# Pythagorean parameterization of rational quadratic three-cycle secant squares

Corpus lines 17501–17850: square-sum palindrome and the 6,3,6 word, 7·3^j, and quadratic cycle of x²−29/16.

Let x<y<z be real distinct points with f(x)=z,f(z)=y,f(y)=x for f(t)=t²+C. Put r=(z−y)/(y−x)>0. The secant identity forces
a=x+y=−(1+r), b=y+z=1/r, c=z+x=−r/(1+r).
Conversely for any r>0 put x=(a+c−b)/2,y=(a+b−c)/2,z=(b+c−a)/2 and C=z−x². We have y−x=b−c=(r²+r+1)/(r(r+1)), z−y=c−a=(r²+r+1)/(r+1), so all three required differences agree with f, and C makes the first equality true. Thus this is an exact one-parameter family; the cycle and C are rational iff r is rational.

The secant magnitudes are all rational squares iff r and 1+r are rational squares: equivalently r=s² and 1+r=t² with rational s,t>0. This is precisely the rational Pythagorean conic t²−s²=1, with s=2uv/(u²−v²), t=(u²+v²)/(u²−v²), rational u>v>0 (integer coprime representatives may be chosen). The signed secants are then −t², s^(−2), −(s/t)². Every primitive Pythagorean triangle with chosen leg as denominator gives such a cycle, and conversely via the ratio s. This is an actual bijection modulo the projective scaling of (u,v); it does not cube triangle coordinates.

The transport-reversed palindrome from the corpus has first and third magnitudes equal iff (1+r)=(1+r)/r, hence r=1 and the original cycle −7/4→5/4→−1/4→−7/4. But r=1 is NOT in the rational secant-square family because 1+r=2 is not a rational square. In fact no common rational rescaling can make all three secants squares at any other r failing the Pythagorean criterion: if q|a|,q|b|,q|c| are squares, their product q³ (since |abc|=1) is a square, so q itself is a rational square. Thus the signed reciprocal word and the literal square-root geometry separate precisely at the unique palindromic rung.

This is not a classification of all possible rational periods, nor a Collatz descent claim. It is a structural 3-cycle to Pythagorean conic bridge with a sharp obstruction at r=1.