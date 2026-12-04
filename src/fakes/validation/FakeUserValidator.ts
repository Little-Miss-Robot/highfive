import type { Validator } from '@contracts/validation/Validator';
import { BooleanValidator } from '@implementations/validation/BooleanValidator';
import { NumberValidator } from '@implementations/validation/NumberValidator';
import { ObjectValidator } from '@implementations/validation/ObjectValidator';
import { OptionalValidator } from '@implementations/validation/OptionalValidator';
import { StringValidator } from '@implementations/validation/StringValidator';

export interface FakeUser {
    name: string
    age: number
    isAdmin?: boolean
}

export class FakeUserValidator implements Validator<FakeUser> {
    private readonly user = new ObjectValidator({
        name: new StringValidator(),
        age: new NumberValidator(),
        isAdmin: new OptionalValidator(new BooleanValidator()),
    });

    public validate(value: unknown): FakeUser {
        const { name, age, isAdmin } = this.user.validate(value);

        return isAdmin === undefined ? { name, age } : { name, age, isAdmin };
    }
}
