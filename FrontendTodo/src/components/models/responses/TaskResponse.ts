import * as React from "react";

export type TaskResponse = {
    key: React.Key;
    name: string;
    description?: string;
};