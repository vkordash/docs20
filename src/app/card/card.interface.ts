export interface CardInterface {
    id_menu  ?: number;
    id_card : number;
    title : string;
    src  ?: string;
    sector  ?: string;
    media  ?: string;
    keywords  ?: string;
    place  ?: string;
    href  ?: string;
    num  ?: string;
    typ ?: number;
    dt_create ?: string,
    dt_public ?: string,
    date  ?: string;
    in_force ?: number;
    dt_force ?: string;
    in_just ?: number;
    num_just ?: string;
    date_just ?: string;
    attach ?:AttachDocsInterface[];
    creatorname ?:string;
    status?:number;
    validto?:Date;
    validfrom?:Date;
    issueddate?:Date;
    accepteddate?:Date;
}

export interface AttachDocsInterface {
    id: number;
    id_card: number;
    typ: number;
    memo: string;
    p7s: number;
    p_a: number;
    fullpath ?: string;
    fullname ?: string;
}