import * as React from "react";
import { Field, Input } from "@fluentui/react-components";

export const FieldComponent = (props) => (
  <Field
    label="Example field"
    // role="alert"
    validationState="success"
    validationMessage="This is a success message."
    {...props}
  >
    <Input />
  </Field>
);