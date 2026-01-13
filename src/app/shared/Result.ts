export enum ResultStatus {
    failed = 'Failed',
    success = 'Success'
}

export class Result {
    status: ResultStatus = ResultStatus.success;
    message: string = '';
    value: any;
    errors: any;
}