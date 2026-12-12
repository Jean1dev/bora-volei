-- Validação mínima do nome em inscrever().
create or replace function public.inscrever(p_slug text, p_nome text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_nome text := btrim(coalesce(p_nome, ''));
  j public.jogos;
  v_id uuid;
  v_token text := public._token(16);
  v_posicao int;
begin
  if char_length(v_nome) not between 2 and 40 then
    perform public._erro('O nome precisa ter de 2 a 40 caracteres');
  end if;
  -- Barra "S", "123", "..." : precisa de ao menos 2 caracteres que não sejam número, espaço ou pontuação.
  if char_length(regexp_replace(v_nome, '[[:space:][:digit:][:punct:]]', '', 'g')) < 2 then
    perform public._erro('Escreve seu nome, com pelo menos 2 letras');
  end if;

  -- Trava o jogo para serializar inscrições simultâneas.
  select * into j from public.jogos where slug = p_slug for update;
  if not found then
    perform public._erro('Jogo não encontrado');
  end if;
  if j.data_hora < now() - interval '3 hours' then
    perform public._erro('Esse jogo já aconteceu');
  end if;
  if (select count(*) from public.inscricoes where jogo_id = j.id) >= 100 then
    perform public._erro('A lista desse jogo está cheia');
  end if;

  insert into public.inscricoes (jogo_id, nome, cancel_token)
  values (j.id, v_nome, v_token)
  returning id into v_id;

  select count(*) into v_posicao from public.inscricoes where jogo_id = j.id;

  return jsonb_build_object(
    'inscricao_id', v_id,
    'cancel_token', v_token,
    'posicao', v_posicao,
    'confirmado', v_posicao <= j.vagas
  );
end $$;

