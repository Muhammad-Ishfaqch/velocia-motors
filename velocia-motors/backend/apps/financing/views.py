from decimal import Decimal
from rest_framework.decorators import api_view
from rest_framework.response import Response
@api_view(["POST"])
def financing_calculate(request):
    try: price=Decimal(str(request.data.get("vehicle_price"))); down=Decimal(str(request.data.get("down_payment",0))); term=int(request.data.get("loan_term")); rate=Decimal(str(request.data.get("interest_rate",0)))
    except Exception: return Response({"success":False,"message":"Invalid financing inputs."},status=400)
    if price<=0 or down<0 or down>=price or term<=0 or rate<0: return Response({"success":False,"message":"Invalid financing values."},status=400)
    loan=price-down; monthly_rate=rate/Decimal("100")/Decimal("12")
    if monthly_rate==0: payment=loan/term
    else: payment=loan*monthly_rate*(1+monthly_rate)**term/((1+monthly_rate)**term-1)
    interest=payment*term-loan; total=down+payment*term
    return Response({"success":True,"data":{"financed_amount":float(loan),"monthly_payment":float(payment),"total_interest":float(interest),"total_cost":float(total)},"message":"Financing calculated successfully."})
