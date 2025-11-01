import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

function AlertComponent() {
  return (
    <>
      <Alert>
        <AlertTitle>Successfully Ordered.</AlertTitle>
        <AlertDescription>
          Your order is on its way! Kindly prepare the exact amount for payment upon delivery.
        </AlertDescription>
      </Alert>
    </>
  );
}

export default AlertComponent;
